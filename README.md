# CodeProfile AI 🚀

Welcome to **CodeProfile AI** – your ultimate coding profile aggregator and AI mentor! 

Have you ever found it annoying to switch between LeetCode, Codeforces, GitHub, and CodeChef just to track your progress? Or wondered what specific topics you should focus on to ace that FAANG interview? That's exactly why we built CodeProfile AI.

## What is it?
CodeProfile AI is a unified dashboard that gathers all your programming stats in one place. It doesn't just show you numbers; it uses AI to analyze your strengths, point out your weaknesses, and give you a personalized roadmap to improve.

### ✨ Key Features
- **Unified Dashboard:** See your LeetCode, Codeforces, CodeChef, and GitHub stats side-by-side.
- **Smart AI Insights:** Get brutally honest (but helpful!) performance reviews based on your actual solved problems and contest ratings.
- **Dynamic Heatmaps & Charts:** Visualize your consistency and topic proficiency at a glance.
- **Company Roadmaps:** Target specific companies (like Google, Amazon, Microsoft) and see how ready you are for their interviews.
- **Interactive AI Mentor:** Chat directly with an AI coach that knows your stats and can recommend your next practice problem.

## 🛠️ Tech Stack
- **Frontend:** Vanilla HTML, CSS, JavaScript (Super fast and clean!)
- **Backend (API & Mock Data):** Node.js & Express
- **AI Microservice:** Python, FastAPI, and LangChain (Powered by Google Gemini / Groq)

## 🚀 How to Run Locally

### 1. Start the Node.js Server
This serves the frontend and handles the mock API routes.
```bash
npm install
node server.js
```
The app will be running at `http://localhost:3000`.

### 2. Start the AI Server (Optional but Recommended)
This handles the smart chat and personalized insights.
Make sure you have Python installed, then run:
```bash
pip install -r requirements.txt
python ai_server.py
```
This runs the AI service on port 5000. You'll need to create a `.env` file with your `GEMINI_API_KEY` or `GROQ_API_KEY` to make the AI fully functional!

## 🤝 Contributing
Feel free to fork this project, open a PR, or submit an issue if you have ideas on how to make it better!

---
*Built with ❤️ for competitive programmers and aspiring software engineers.*
