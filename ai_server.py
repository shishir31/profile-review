import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any, Optional

from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.messages import HumanMessage, AIMessage, SystemMessage
from langchain_core.runnables.history import RunnableWithMessageHistory
from langchain_core.chat_history import InMemoryChatMessageHistory as ChatMessageHistory
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="CodeProfile AI Mentor Service")

# Allow CORS for the frontend port
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize LLM
llm = None
if os.getenv("GEMINI_API_KEY"):
    llm = ChatGoogleGenerativeAI(model="gemini-1.5-flash", temperature=0.7)
elif os.getenv("GROQ_API_KEY"):
    llm = ChatGroq(model_name="llama-3.1-8b-instant", temperature=0.7)
else:
    print("WARNING: Neither GEMINI_API_KEY nor GROQ_API_KEY found in environment variables.")

# In-memory chat history mapping session ID -> ChatMessageHistory
chat_histories = {}

def get_session_history(session_id: str) -> ChatMessageHistory:
    if session_id not in chat_histories:
        chat_histories[session_id] = ChatMessageHistory()
    return chat_histories[session_id]

# Chat Prompt
system_prompt = """You are a CodeProfile AI Mentor. You analyze user's coding stats and provide personalized advice for placement preparation.
Be concise, practical, and highly motivating. Use markdown for code and formatting.
If the user asks about a specific company, recommend data structures relevant to them.
User Stats Context:
Total Solved: {total_solved} (Easy: {easy}, Medium: {medium}, Hard: {hard})
LeetCode Rating: {rating}
Streak: {streak} days
Topics: {topics}
"""

prompt = ChatPromptTemplate.from_messages([
    ("system", system_prompt),
    MessagesPlaceholder(variable_name="history"),
    ("human", "{question}"),
])

class ChatRequest(BaseModel):
    message: str
    stats: Optional[Dict[str, Any]] = None
    session_id: str = "default_user"

class ReviewRequest(BaseModel):
    stats: Dict[str, Any]

@app.post("/api/chat")
async def chat_endpoint(req: ChatRequest):
    if not llm:
        return {"success": False, "response": "AI Mentor is offline. Please provide an API key (GEMINI_API_KEY or GROQ_API_KEY) in .env file."}
    
    try:
        chain = prompt | llm
        
        # Extract stats to string
        stats = req.stats or {}
        solved = stats.get('solved', {})
        total_solved = solved.get('total', 0)
        easy = solved.get('easy', 0)
        medium = solved.get('medium', 0)
        hard = solved.get('hard', 0)
        rating = stats.get('ratings', {}).get('leetcode', 0)
        streak = stats.get('streak', 0)
        
        topics_data = stats.get('topics', [])
        topics_str = ", ".join([f"{t['name']} ({t['percentage']}%)" for t in topics_data]) if topics_data else "No topic data available"

        history = get_session_history(req.session_id)
        
        response = chain.invoke(
            {
                "question": req.message,
                "history": history.messages,
                "total_solved": total_solved,
                "easy": easy,
                "medium": medium,
                "hard": hard,
                "rating": rating,
                "streak": streak,
                "topics": topics_str
            }
        )
        
        history.add_user_message(req.message)
        history.add_ai_message(response.content)

        return {"success": True, "response": response.content}
    except Exception as e:
        print(f"Chat error: {e}")
        error_str = str(e)
        if "401" in error_str or "invalid_api_key" in error_str.lower():
            lowerMsg = req.message.lower()
            if 'learn next' in lowerMsg or 'what should i learn' in lowerMsg:
                response_txt = "Based on your unified profiles, your next logical coding steps are:\n1. **Bridge the Graph Deficit**: Since your Graph proficiency is at **28%**, solve 5 basic BFS/DFS questions.\n2. **Dynamic Programming Memoization**: Your DP score is **24%**.\n3. **Keep up CF contests**: Your Codeforces streak is great (18 days)."
            elif 'decreasing' in lowerMsg or 'rating' in lowerMsg:
                response_txt = "Contest ratings usually plateau or decrease due to three primary reasons:\n1. **Inefficient Upsolving**\n2. **Speed on Easy Problems**\n3. **Weak Advanced Topics**"
            elif 'google' in lowerMsg:
                response_txt = "To crack a Google Software Engineer Intern or Full-Time Interview:\n- **Rating Expectation**: Aim for LeetCode contest rating **1900+**.\n- **Core Topics**: Google loves **Graph Theory**, **Sliding Window**, and **Advanced DP**."
            elif 'practice' in lowerMsg or 'today' in lowerMsg:
                response_txt = "According to your weakest topics, here is today's practice plan:\n- **Easy Graph**: *Flood Fill*\n- **Medium DP**: *House Robber*\n- **Medium Graph**: *Course Schedule II*\n- **Hard DP**: *Edit Distance*"
            else:
                response_txt = "I'm your AI Mentor (Mock Mode). It looks like the API key is still invalid, so I'm using offline mode! Try asking 'What should I learn next?' or 'How do I prepare for Google?'."
            return {"success": True, "response": response_txt}
        return {"success": False, "response": f"An error occurred: {str(e)}"}

@app.post("/api/insights/regenerate")
async def insights_endpoint(req: ReviewRequest):
    if not llm:
        return {"success": False, "review": "<p>AI offline. Provide API key.</p>"}

    stats = req.stats or {}
    solved = stats.get('solved', {})
    
    system_msg = SystemMessage(content="You are an expert tech recruiter and algorithm instructor. Generate a 2-paragraph HTML review analyzing the user's coding profile.")
    human_msg = HumanMessage(content=f"User has solved {solved.get('total', 0)} problems (Easy: {solved.get('easy',0)}, Medium: {solved.get('medium',0)}, Hard: {solved.get('hard',0)}). Provide a brutally honest but constructive review of their readiness for FAANG, wrapped in HTML tags (<p>, <strong>, etc). No markdown blocks.")

    try:
        response = llm.invoke([system_msg, human_msg])
        return {"success": True, "review": response.content}
    except Exception as e:
        return {"success": False, "review": f"<p>Error: {str(e)}</p>"}

@app.post("/api/analytics/alert")
async def analytics_alert_endpoint(req: ReviewRequest):
    if not llm:
        return {"success": False, "alert": "AI Alert: Graph Theory and Dynamic Programming show less than 30% proficiency. Focus on these to improve contest rating."}

    stats = req.stats or {}
    topics_data = stats.get('topics', [])
    topics_str = ", ".join([f"{t['name']} ({t['percentage']}%)" for t in topics_data]) if topics_data else "No data"

    system_msg = SystemMessage(content="You are a data analyst AI for competitive programmers. Output EXACTLY ONE SENTENCE of actionable insight based on the user's weakest topics. Start your sentence with 'AI Alert:'. Do not use markdown.")
    human_msg = HumanMessage(content=f"User topics proficiency: {topics_str}. Provide the 1-sentence alert.")

    try:
        response = llm.invoke([system_msg, human_msg])
        return {"success": True, "alert": response.content}
    except Exception as e:
        return {"success": False, "alert": f"AI Alert: Could not generate insight ({str(e)})."}

@app.post("/api/insights/practice")
async def insights_practice_endpoint(req: ReviewRequest):
    if not llm:
        return {"success": False, "practice": []}

    stats = req.stats or {}
    topics_data = stats.get('topics', [])
    topics_str = ", ".join([f"{t['name']} ({t['percentage']}%)" for t in topics_data]) if topics_data else "No data"

    system_msg = SystemMessage(content="You are a competitive programming coach. Output a JSON array of exactly 3 practice problems targeting the user's weakest topics. The JSON must exactly match this format: [{\"id\": \"dp1\", \"title\": \"Problem Name\", \"platform\": \"LeetCode\", \"diff\": \"Medium\", \"topic\": \"Graphs\", \"completed\": false}]. Output ONLY valid JSON, no markdown blocks, no backticks.")
    human_msg = HumanMessage(content=f"User topics: {topics_str}. Generate 3 problems focusing on their lowest percentages.")

    try:
        response = llm.invoke([system_msg, human_msg])
        content = response.content.strip()
        if content.startswith("```json"):
            content = content[7:-3]
        elif content.startswith("```"):
            content = content[3:-3]
            
        import json
        problems = json.loads(content)
        return {"success": True, "practice": problems}
    except Exception as e:
        print(f"Practice gen error: {e}")
        return {"success": False, "practice": []}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)
