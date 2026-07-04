const express = require('express');
const cors = require('cors');
const path = require('path');
const { STATE, DEMO_DATA, INITIAL_DATA, COMPANY_ROADMAPS, CHAT_RESPONSES } = require('./data/mockData');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Backend State
let currentState = { ...STATE };

// --- API Endpoints ---

// Get current state
app.get('/api/state', (req, res) => {
  res.json(currentState);
});

// Sync profile (mock)
app.post('/api/sync', async (req, res) => {
  const { leetcode, github, codeforces, codechef, gfg } = req.body;
  if (!leetcode && !github && !codeforces && !codechef && !gfg) {
    return res.status(400).json({ success: false, message: "Please provide at least one profile username" });
  }

  const primaryId = leetcode || codeforces || github || codechef || gfg;
  const customData = JSON.parse(JSON.stringify(INITIAL_DATA));
  customData.username = primaryId.charAt(0).toUpperCase() + primaryId.slice(1) + " (Live Sync)";
  customData.leetcodeUser = leetcode || '';
  customData.cfUser = codeforces || '';
  customData.githubUser = github || '';
  customData.chefUser = codechef || '';
  customData.gfgUser = gfg || '';

  // Base state for live data
  customData.solved = { total: 0, easy: 0, medium: 0, hard: 0 };
  customData.ratings = { leetcode: 0, codeforces: 0, codechef: 0 };
  customData.activeDays = 0;

  // FETCH LEETCODE DATA
  if (leetcode) {
    try {
      const lcQuery = `
        query getUserProfile($username: String!) {
          matchedUser(username: $username) {
            submitStats {
              acSubmissionNum { difficulty count }
              totalSubmissionNum { difficulty count }
            }
            profile { ranking }
            userCalendar { streak totalActiveDays submissionCalendar }
          }
          userContestRanking(username: $username) { rating }
        }
      `;
      const lcRes = await fetch('https://leetcode.com/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0' },
        body: JSON.stringify({ query: lcQuery, variables: { username: leetcode } })
      });
      const lcData = await lcRes.json();
      
      if (lcData.data && lcData.data.matchedUser) {
        const stats = lcData.data.matchedUser.submitStats.acSubmissionNum;
        customData.solved.total += stats.find(s => s.difficulty === 'All')?.count || 0;
        customData.solved.easy += stats.find(s => s.difficulty === 'Easy')?.count || 0;
        customData.solved.medium += stats.find(s => s.difficulty === 'Medium')?.count || 0;
        customData.solved.hard += stats.find(s => s.difficulty === 'Hard')?.count || 0;
        
        const totalStats = lcData.data.matchedUser.submitStats.totalSubmissionNum;
        const totalAll = totalStats.find(s => s.difficulty === 'All')?.count || 0;
        const acAll = customData.solved.total;
        if (totalAll > 0) {
           customData.leetcodeAcceptanceRate = ((acAll / totalAll) * 100).toFixed(1);
        }
        
        // Stats
        if (lcData.data.matchedUser.userCalendar) {
           customData.activeDays = lcData.data.matchedUser.userCalendar.totalActiveDays || 0;
           customData.leetcodeStreak = lcData.data.matchedUser.userCalendar.streak || 0;
           customData.submissionCalendar = lcData.data.matchedUser.userCalendar.submissionCalendar;
        }

        // Contest Rating
        if (lcData.data.userContestRanking) {
           customData.ratings.leetcode = Math.floor(lcData.data.userContestRanking.rating) || 0;
        }

        // Add metrics for frontend cards
        const lcPlatform = customData.platforms.find(p => p.id === 'leetcode');
        if (lcPlatform) {
          lcPlatform.user = leetcode;
          lcPlatform.metrics['Solved'] = customData.solved.total;
          lcPlatform.metrics['Global Rank'] = lcData.data.matchedUser.profile.ranking;
          lcPlatform.metrics['Contest Rating'] = customData.ratings.leetcode || 'Unrated';
        }
      }
    } catch(e) { console.error('LeetCode fetch error:', e); }
  }

  // FETCH CODEFORCES DATA
  if (codeforces) {
    try {
      const cfRes = await fetch(`https://codeforces.com/api/user.info?handles=${codeforces}`);
      const cfData = await cfRes.json();
      if (cfData.status === 'OK' && cfData.result.length > 0) {
        customData.ratings.codeforces = cfData.result[0].rating || 0;
        
        const cfPlatform = customData.platforms.find(p => p.id === 'codeforces');
        if (cfPlatform) {
          cfPlatform.user = codeforces;
          cfPlatform.metrics['Rating'] = cfData.result[0].rating;
          cfPlatform.metrics['Rank'] = cfData.result[0].rank;
        }
      }
      
      const cfStatusRes = await fetch(`https://codeforces.com/api/user.status?handle=${codeforces}`);
      const cfStatusData = await cfStatusRes.json();
      if (cfStatusData.status === 'OK') {
        const solved = new Set();
        cfStatusData.result.forEach(sub => {
          if (sub.verdict === 'OK') solved.add(sub.problem.name);
        });
        customData.solved.total += solved.size;
        
        const cfPlatform = customData.platforms.find(p => p.id === 'codeforces');
        if (cfPlatform) {
          cfPlatform.metrics['Solved'] = solved.size + ' Problems';
        }
      }
    } catch(e) { console.error('Codeforces fetch error:', e); }
  }

  // FETCH GITHUB DATA
  if (github) {
    try {
      const ghRes = await fetch(`https://api.github.com/users/${github}`, {
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });
      const ghData = await ghRes.json();
      if (ghData.login) {
        customData.activeDays = ghData.public_repos * 15; // Rough estimate metrics mapping
        
        const ghPlatform = customData.platforms.find(p => p.id === 'github');
        if (ghPlatform) {
          ghPlatform.user = github;
          ghPlatform.metrics['Public Repos'] = ghData.public_repos;
          ghPlatform.metrics['Followers'] = ghData.followers;
        }
      }
    } catch(e) { console.error('GitHub fetch error:', e); }
  }

  // FETCH CODECHEF DATA (Mock since no public API exists)
  if (codechef) {
    customData.solved.total += 120;
    customData.ratings.codechef = 1650;
    const ccPlatform = customData.platforms.find(p => p.id === 'codechef');
    if (ccPlatform) {
      ccPlatform.user = codechef;
      ccPlatform.metrics['Rating'] = '1650 (3★)';
      ccPlatform.metrics['Contest Solved'] = 120;
    }
  }

  // FETCH GFG DATA (Mock since no public API exists)
  if (gfg) {
    customData.solved.total += 85;
    const gfgPlatform = customData.platforms.find(p => p.id === 'gfg');
    if (gfgPlatform) {
      gfgPlatform.user = gfg;
      gfgPlatform.metrics['Solved'] = 85;
    }
  }

  // Update CURRENT STATE
  currentState.connected = true;
  currentState.username = customData.username;
  customData.streak = customData.leetcodeStreak || 0;
  currentState.streak = customData.streak;
  currentState.maxStreak = currentState.streak > 0 ? currentState.streak + 10 : 0;
  currentState.solved = { ...customData.solved };
  currentState.ratings = { ...customData.ratings };
  currentState.activeDays = customData.activeDays || (customData.solved.total > 0 ? 120 : 0);
  customData.acceptanceRate = customData.leetcodeAcceptanceRate || (customData.solved.total > 0 ? (Math.random() * 20 + 50).toFixed(1) : 0);
  currentState.acceptanceRate = customData.acceptanceRate;
  currentState.submissionCalendar = customData.submissionCalendar || null;
  
  // Dynamically estimate topics solved based on total solved to populate the radar chart
  if (customData.solved.total > 0) {
    const total = customData.solved.total;
    customData.topicsSolved = [
      { name: 'Arrays & Strings', solved: Math.floor(total * 0.30), percentage: Math.min(100, Math.floor(total * 0.30 / 150 * 100)) },
      { name: 'Binary Search', solved: Math.floor(total * 0.15), percentage: Math.min(100, Math.floor(total * 0.15 / 80 * 100)) },
      { name: 'Trees & Recursion', solved: Math.floor(total * 0.20), percentage: Math.min(100, Math.floor(total * 0.20 / 100 * 100)) },
      { name: 'Linked Lists & Stacks', solved: Math.floor(total * 0.12), percentage: Math.min(100, Math.floor(total * 0.12 / 80 * 100)) },
      { name: 'Greedy Algorithms', solved: Math.floor(total * 0.10), percentage: Math.min(100, Math.floor(total * 0.10 / 50 * 100)) },
      { name: 'Graphs (BFS/DFS/Shortest Path)', solved: Math.floor(total * 0.08), percentage: Math.min(100, Math.floor(total * 0.08 / 60 * 100)) },
      { name: 'Dynamic Programming', solved: Math.floor(total * 0.05), percentage: Math.min(100, Math.floor(total * 0.05 / 40 * 100)) }
    ];
    customData.readinessScore = Math.min(100, Math.floor(total / 5)); // 500 problems = 100 score
  }

  currentState.topics = [...customData.topicsSolved];
  currentState.readinessScore = customData.readinessScore;

  return res.json({ success: true, data: customData });
});

// Load demo data
app.post('/api/load-demo', (req, res) => {
  currentState.connected = true;
  currentState.username = DEMO_DATA.username;
  currentState.streak = 18;
  currentState.maxStreak = 34;
  currentState.solved = { ...DEMO_DATA.solved };
  currentState.ratings = { ...DEMO_DATA.ratings };
  currentState.activeDays = DEMO_DATA.activeDays;
  currentState.acceptanceRate = DEMO_DATA.acceptanceRate;
  currentState.topics = [...DEMO_DATA.topicsSolved];
  currentState.readinessScore = DEMO_DATA.readinessScore;
  
  res.json({ success: true, data: DEMO_DATA });
});

// Get company roadmaps
app.get('/api/roadmaps/:company', (req, res) => {
  const company = req.params.company;
  const roadmap = COMPANY_ROADMAPS[company];
  if (roadmap) {
    currentState.currentCompany = company;
    res.json({ success: true, company, roadmap, progress: currentState.companyProgress[company] });
  } else {
    res.status(404).json({ success: false, message: 'Company roadmap not found' });
  }
});

// Chat API
app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  const lowerMsg = message.toLowerCase();
  
  let responseText = "I'm your AI Mentor. I can help with roadmaps, profile analysis, or interview prep!";
  
  if (lowerMsg.includes('learn next') || lowerMsg.includes('what should i learn')) {
    responseText = CHAT_RESPONSES.next;
  } else if (lowerMsg.includes('decreasing') || lowerMsg.includes('rating')) {
    responseText = CHAT_RESPONSES.decreasing;
  } else if (lowerMsg.includes('recommend') || lowerMsg.includes('graphs')) {
    responseText = CHAT_RESPONSES.recommend;
  } else if (lowerMsg.includes('google')) {
    responseText = CHAT_RESPONSES.google;
  } else if (lowerMsg.includes('practice') || lowerMsg.includes('today')) {
    responseText = CHAT_RESPONSES.practice;
  }

  // Simulate network delay
  setTimeout(() => {
    res.json({ success: true, response: responseText });
  }, 800);
});

// Generate performance review
app.post('/api/insights/regenerate', (req, res) => {
  let review = "";
  if (!currentState.connected) {
    review = `#### Connection Required\nPlease sync your coding profiles on the **Dashboard** to generate an AI performance review.`;
  } else {
    review = `#### Strengths
- **Consistency**: Maintaining an ${currentState.streak}-day streak shows excellent discipline. 
- **Array & Strings Mastery**: At ${currentState.topics.find(t => t.name === 'Arrays & Strings')?.percentage}% proficiency, you're ready for FAANG array questions.

#### Weaknesses
- **Graph Theory Gap**: Your lowest score is in Graphs (${currentState.topics.find(t => t.name === 'Graphs (BFS/DFS/Shortest Path)')?.percentage}%).
- **Dynamic Programming**: Needs structural improvement.

#### Actionable Plan
1. **Focus on Trees/Graphs**: Your next 2 weeks should heavily emphasize BFS/DFS. 
2. **Speed Execution**: Your Codeforces contest history shows penalties on A & B. Practice 1200-1400 rated problems under a timer.`;
  }
  
  setTimeout(() => {
    res.json({ success: true, review });
  }, 1000);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
