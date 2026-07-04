/* ==========================================
   CodeProfile AI - Interactive Frontend Controller
   ========================================== */

// App State Management
const STATE = {
  connected: false,
  username: 'Aspirant Coding',
  streak: 18,
  maxStreak: 34,
  solved: {
    total: 0,
    easy: 0,
    medium: 0,
    hard: 0
  },
  ratings: {
    leetcode: 0,
    codeforces: 0,
    codechef: 0
  },
  activeDays: 0,
  acceptanceRate: 0,
  topics: [
    { name: 'Arrays & Strings', solved: 0, percentage: 88 },
    { name: 'Binary Search', solved: 0, percentage: 75 },
    { name: 'Trees & Recursion', solved: 0, percentage: 55 },
    { name: 'Linked Lists & Stacks', solved: 0, percentage: 70 },
    { name: 'Greedy Algorithms', solved: 0, percentage: 65 },
    { name: 'Graphs (BFS/DFS/Shortest Path)', solved: 0, percentage: 28 },
    { name: 'Dynamic Programming', solved: 0, percentage: 24 }
  ],
  readinessScore: 0,
  currentCompany: 'google',
  companyProgress: {
    google: [false, false, false, false],
    amazon: [false, false, false, false],
    microsoft: [false, false, false, false],
    flipkart: [false, false, false, false],
    adobe: [false, false, false, false],
    atlassian: [false, false, false, false]
  },
  dailyPractice: [
    { id: 'dp1', title: 'Merge Sorted Array', platform: 'LeetCode', diff: 'Easy', topic: 'Arrays', completed: false },
    { id: 'dp2', title: 'Binary Tree Inorder Traversal', platform: 'LeetCode', diff: 'Easy', topic: 'Trees', completed: false },
    { id: 'dp3', title: 'Number of Islands', platform: 'LeetCode', diff: 'Medium', topic: 'Graphs', completed: false },
    { id: 'dp4', title: 'Longest Palindromic Substring', platform: 'LeetCode', diff: 'Medium', topic: 'Strings', completed: false },
    { id: 'dp5', title: 'Edit Distance', platform: 'LeetCode', diff: 'Hard', topic: 'DP', completed: false }
  ]
};

// Demo/Sample Profile Data database
const DEMO_DATA = {
  username: 'Siddharth Sharma',
  leetcodeUser: 'sid_leetcode',
  cfUser: 'sid_cf',
  chefUser: 'sid_chef',
  githubUser: 'sid_github',
  gfgUser: 'sid_gfg',
  solved: {
    total: 1025,
    easy: 420,
    medium: 485,
    hard: 120
  },
  ratings: {
    leetcode: 1840,
    codeforces: 1620,
    codechef: 1850
  },
  activeDays: 214,
  acceptanceRate: 63.8,
  topicsSolved: [
    { name: 'Arrays & Strings', solved: 240, percentage: 88 },
    { name: 'Binary Search', solved: 145, percentage: 75 },
    { name: 'Trees & Recursion', solved: 110, percentage: 55 },
    { name: 'Linked Lists & Stacks', solved: 130, percentage: 70 },
    { name: 'Greedy Algorithms', solved: 160, percentage: 65 },
    { name: 'Graphs (BFS/DFS/Shortest Path)', solved: 85, percentage: 28 },
    { name: 'Dynamic Programming', solved: 55, percentage: 24 }
  ],
  readinessScore: 82,
  contests: [
    { platform: 'Codeforces', contest: 'CF Round 912 (Div. 2)', rank: '1240', ratingChange: '+45', currentRating: '1620', category: 'Excellent' },
    { platform: 'LeetCode', contest: 'Weekly Contest 384', rank: '890', ratingChange: '+18', currentRating: '1840', category: 'Very Good' },
    { platform: 'CodeChef', contest: 'Starters 120 (Div. 2)', rank: '315', ratingChange: '+85', currentRating: '1850', category: 'Outstanding' },
    { platform: 'Codeforces', contest: 'CF Round 908 (Div. 2)', rank: '3810', ratingChange: '-32', currentRating: '1575', category: 'Average' },
    { platform: 'LeetCode', contest: 'Biweekly Contest 122', rank: '2104', ratingChange: '-12', currentRating: '1822', category: 'Good' }
  ],
  platforms: [
    { id: 'leetcode', name: 'LeetCode', user: 'sid_leetcode', icon: 'fa-code text-leetcode', metrics: { 'Solved': '480 / 2800', 'Acceptance': '64.2%', 'Contest Rating': '1840', 'Global Rank': 'Top 4.2%' } },
    { id: 'codeforces', name: 'Codeforces', user: 'sid_cf', icon: 'fa-award text-codeforces', metrics: { 'Solved': '280 Problems', 'Rank': 'Specialist', 'Rating': '1620 (Peak 1680)', 'Contests': '42' } },
    { id: 'github', name: 'GitHub', user: 'sid_github', icon: 'fa-brands fa-github text-white', metrics: { 'Commits': '840', 'Public Repos': '18', 'Contributions': '312', 'Followers': '45' } },
    { id: 'codechef', name: 'CodeChef', user: 'sid_chef', icon: 'fa-solid fa-utensils text-orange', metrics: { 'Rating': '1850 (4★)', 'Contest Solved': '68', 'Global Rank': '4120', 'Streak': '8 Days' } },
    { id: 'gfg', name: 'GeeksforGeeks', user: 'sid_gfg', icon: 'fa-solid fa-graduation-cap text-success', metrics: { 'Solved': '145', 'School/Basic': '40', 'Easy/Med': '95', 'Hard': '10' } }
  ]
};

// Empty/Initial State database
const INITIAL_DATA = {
  username: 'Aspirant Coding',
  leetcodeUser: '',
  cfUser: '',
  chefUser: '',
  githubUser: '',
  gfgUser: '',
  solved: { total: 0, easy: 0, medium: 0, hard: 0 },
  ratings: { leetcode: 0, codeforces: 0, codechef: 0 },
  activeDays: 0,
  acceptanceRate: 0,
  topicsSolved: [
    { name: 'Arrays & Strings', solved: 0, percentage: 0 },
    { name: 'Binary Search', solved: 0, percentage: 0 },
    { name: 'Trees & Recursion', solved: 0, percentage: 0 },
    { name: 'Linked Lists & Stacks', solved: 0, percentage: 0 },
    { name: 'Greedy Algorithms', solved: 0, percentage: 0 },
    { name: 'Graphs (BFS/DFS/Shortest Path)', solved: 0, percentage: 0 },
    { name: 'Dynamic Programming', solved: 0, percentage: 0 }
  ],
  readinessScore: 0,
  contests: [],
  platforms: [
    { id: 'leetcode', name: 'LeetCode', user: 'Not Connected', icon: 'fa-code text-leetcode', metrics: { 'Solved': '--', 'Acceptance': '--', 'Contest Rating': '--', 'Global Rank': '--' } },
    { id: 'codeforces', name: 'Codeforces', user: 'Not Connected', icon: 'fa-award text-codeforces', metrics: { 'Solved': '--', 'Rank': '--', 'Rating': '--', 'Contests': '--' } },
    { id: 'github', name: 'GitHub', user: 'Not Connected', icon: 'fa-brands fa-github text-white', metrics: { 'Commits': '--', 'Public Repos': '--', 'Contributions': '--', 'Followers': '--' } },
    { id: 'codechef', name: 'CodeChef', user: 'Not Connected', icon: 'fa-solid fa-utensils text-orange', metrics: { 'Rating': '--', 'Contest Solved': '--', 'Global Rank': '--', 'Streak': '--' } },
    { id: 'gfg', name: 'GeeksforGeeks', user: 'Not Connected', icon: 'fa-solid fa-graduation-cap text-success', metrics: { 'Solved': '--', 'School/Basic': '--', 'Easy/Med': '--', 'Hard': '--' } }
  ]
};

// Company Roadmaps Database
const COMPANY_ROADMAPS = {
  google: [
    {
      week: 'Week 1',
      topic: 'Advanced Arrays & Sliding Window',
      desc: 'Master multi-pointer strategies, window dynamic expansion, and subarray hashing.',
      problems: [
        { id: 'g_w1_p1', title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', completed: false },
        { id: 'g_w1_p2', title: 'Minimum Window Substring', difficulty: 'Hard', completed: false },
        { id: 'g_w1_p3', title: 'Fruit Into Baskets', difficulty: 'Medium', completed: false }
      ]
    },
    {
      week: 'Week 2',
      topic: 'Graphs - BFS, DFS & Shortest Paths',
      desc: 'Google heavily emphasizes graph coloring, topological sorting, and Dijkstra algorithms.',
      problems: [
        { id: 'g_w2_p1', title: 'Course Schedule II', difficulty: 'Medium', completed: false },
        { id: 'g_w2_p2', title: 'Shortest Path in a Grid with Obstacles Elimination', difficulty: 'Hard', completed: false },
        { id: 'g_w2_p3', title: 'Network Delay Time', difficulty: 'Medium', completed: false }
      ]
    },
    {
      week: 'Week 3',
      topic: 'Dynamic Programming - Knapsack & Game DP',
      desc: 'Subproblem optimizations, multi-decision matrices, and sequence alignments.',
      problems: [
        { id: 'g_w3_p1', title: 'Edit Distance', difficulty: 'Hard', completed: false },
        { id: 'g_w3_p2', title: 'Predict the Winner', difficulty: 'Medium', completed: false },
        { id: 'g_w3_p3', title: 'Longest Palindromic Subsequence', difficulty: 'Medium', completed: false }
      ]
    },
    {
      week: 'Week 4',
      topic: 'Segment Trees & Advanced Trie structures',
      desc: 'Range queries and fast retrieval dictionaries.',
      problems: [
        { id: 'g_w4_p1', title: 'Range Sum Query - Mutable', difficulty: 'Hard', completed: false },
        { id: 'g_w4_p2', title: 'Word Search II', difficulty: 'Hard', completed: false },
        { id: 'g_w4_p3', title: 'Count of Smaller Numbers After Self', difficulty: 'Hard', completed: false }
      ]
    }
  ],
  amazon: [
    {
      week: 'Week 1',
      topic: 'Binary Tree, Traversals & Heap',
      desc: 'Priority queues, level-order iterations, and LCA structures.',
      problems: [
        { id: 'a_w1_p1', title: 'Lowest Common Ancestor of a Binary Tree', difficulty: 'Medium', completed: false },
        { id: 'a_w1_p2', title: 'K Closest Points to Origin', difficulty: 'Medium', completed: false },
        { id: 'a_w1_p3', title: 'Top K Frequent Elements', difficulty: 'Medium', completed: false }
      ]
    },
    {
      week: 'Week 2',
      topic: 'LRU Caching & Two Pointers',
      desc: 'System design-oriented DSA questions and container optimizations.',
      problems: [
        { id: 'a_w2_p1', title: 'LRU Cache Design', difficulty: 'Medium', completed: false },
        { id: 'a_w2_p2', title: 'Container With Most Water', difficulty: 'Medium', completed: false },
        { id: 'a_w2_p3', title: '3Sum', difficulty: 'Medium', completed: false }
      ]
    },
    {
      week: 'Week 3',
      topic: 'Graph Search & BFS',
      desc: 'Matrix cell queueing, connected components, and BFS queue states.',
      problems: [
        { id: 'a_w3_p1', title: 'Number of Islands', difficulty: 'Medium', completed: false },
        { id: 'a_w3_p2', title: 'Rotting Oranges', difficulty: 'Medium', completed: false },
        { id: 'a_w3_p3', title: 'Word Ladder', difficulty: 'Hard', completed: false }
      ]
    },
    {
      week: 'Week 4',
      topic: 'DP & Greedy Partitioning',
      desc: 'Linear memoizations, stock buying matrices, and scheduling interval cuts.',
      problems: [
        { id: 'a_w4_p1', title: 'Best Time to Buy and Sell Stock III', difficulty: 'Hard', completed: false },
        { id: 'a_w4_p2', title: 'Partition Labels', difficulty: 'Medium', completed: false },
        { id: 'a_w4_p3', title: 'Jump Game II', difficulty: 'Medium', completed: false }
      ]
    }
  ],
  microsoft: [
    {
      week: 'Week 1',
      topic: 'Matrix & Multi-Dimensional search',
      desc: 'Spiral matrices, binary rotations, and boundary trackers.',
      problems: [
        { id: 'm_w1_p1', title: 'Search a 2D Matrix II', difficulty: 'Medium', completed: false },
        { id: 'm_w1_p2', title: 'Spiral Matrix', difficulty: 'Medium', completed: false },
        { id: 'm_w1_p3', title: 'Rotate Image', difficulty: 'Medium', completed: false }
      ]
    },
    {
      week: 'Week 2',
      topic: 'Linked List and Stack Expressions',
      desc: 'Reversals, circular loop tests, and nested token parses.',
      problems: [
        { id: 'm_w2_p1', title: 'Reverse Nodes in k-Group', difficulty: 'Hard', completed: false },
        { id: 'm_w2_p2', title: 'Min Stack Design', difficulty: 'Medium', completed: false },
        { id: 'm_w2_p3', title: 'Decode String', difficulty: 'Medium', completed: false }
      ]
    },
    {
      week: 'Week 3',
      topic: 'BST Node Alignments & Binary search',
      desc: 'Tree splits, sorting filters, and range cuts.',
      problems: [
        { id: 'm_w3_p1', title: 'Validate Binary Search Tree', difficulty: 'Medium', completed: false },
        { id: 'm_w3_p2', title: 'Search in Rotated Sorted Array', difficulty: 'Medium', completed: false },
        { id: 'm_w3_p3', title: 'Median of Two Sorted Arrays', difficulty: 'Hard', completed: false }
      ]
    },
    {
      week: 'Week 4',
      topic: 'Backtracking & Target Paths',
      desc: 'Permutations, combinations, and cell searches.',
      problems: [
        { id: 'm_w4_p1', title: 'Word Search', difficulty: 'Medium', completed: false },
        { id: 'm_w4_p2', title: 'N-Queens Solver', difficulty: 'Hard', completed: false },
        { id: 'm_w4_p3', title: 'Generate Parentheses', difficulty: 'Medium', completed: false }
      ]
    }
  ]
};

// Preset Chat Mentor Responses database
const CHAT_RESPONSES = {
  next: `Based on your unified profiles, your next logical coding steps are:
1. **Bridge the Graph Deficit**: Since your Graph proficiency is at **28%**, solve 5 basic BFS/DFS questions. Start with *LeetCode 200: Number of Islands*.
2. **Dynamic Programming Memoization**: Your DP score is **24%**. Don't jump to Hard DP; master the 1D memoization templates on LeetCode first (*Climbing Stairs*, *House Robber*).
3. **Keep up CF contests**: Your Codeforces streak is great (18 days). Continue participating in Div.3 rounds. Let me know if you want a curated list of topic-wise practice problems!`,

  decreasing: `Contest ratings usually plateau or decrease due to three primary reasons:
1. **Inefficient Upsolving**: Do you review the problems you couldn't solve during the contest? If not, you are missing out on the key logic gap. Upsolve at least *one* question after every contest.
2. **Speed on Easy Problems**: If you take 40+ minutes on Problem A and B in Codeforces, your penalty score kills the rating even if you solve C. Practice speed runs on questions rated CF 800 - 1100.
3. **Weak Advanced Topics**: When Problem C or D involves Graphs or DP, your rating drops because of these gaps. Focus on building core templates. Let's fix your Graph theory templates today!`,

  recommend: `Here are 5 highly recommended LeetCode Medium questions on Graphs, ordered by difficulty:
1. [Number of Islands](https://leetcode.com/problems/number-of-islands/) - *BFS/DFS Grid traversal*
2. [Course Schedule](https://leetcode.com/problems/course-schedule/) - *Topological Sort / Cycle Detection*
3. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) - *Classic BFS Queue*
4. [Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/) - *BFS/DFS Graph Coloring*
5. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) - *Dijkstra Shortest Path*

Which one would you like to discuss the pseudo-code for first?`,

  google: `To crack a Google Software Engineer Intern or Full-Time Interview:
- **Rating Expectation**: Aim for LeetCode contest rating **1900+** (Knight) or Codeforces **1600+** (Specialist).
- **Core Topics**: Google loves **Graph Theory** (Topological Sort, Dijkstra, union-find), **Sliding Window**, and **Advanced DP**.
- **Interactive Prep Guide**: I have updated your **Company Prep** tab to Google Mode. It includes a custom 4-week calendar containing Segment Trees and dynamic grids. Focus on writing clean code and explaining time complexity!`,

  practice: `According to your weakest topics (Graphs and DP), here is today's practice plan:
- **Easy Graph**: *Flood Fill* (BFS/DFS Grid Basics)
- **Medium DP**: *House Robber* (1D state transition)
- **Medium Graph**: *Course Schedule II* (Topological Sort)
- **Medium Arrays**: *Product of Array Except Self* (Prefix/Suffix array logic)
- **Hard DP**: *Edit Distance* (2D Grid Alignment)

Check off these problems in the **Daily Practice Problems** dashboard card in the **AI Insights** tab as you solve them!`
};


// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initConsistencyHeatmap();
  loadData(INITIAL_DATA, false); // Load empty state by default
  
  // Set Event Listeners
  document.getElementById('btn-connect-profiles').addEventListener('click', handleProfileSync);
  document.getElementById('btn-regenerate-review').addEventListener('click', refreshAIReview);
  document.getElementById('btn-chat-send').addEventListener('click', handleChatSubmit);
  document.getElementById('chat-input-field').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleChatSubmit();
  });

  // Prompt buttons in chat
  document.querySelectorAll('.chat-prompt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const query = btn.getAttribute('data-query');
      document.getElementById('chat-input-field').value = query;
      handleChatSubmit();
    });
  });

  // Company selection selector
  document.querySelectorAll('.company-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.company-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const company = pill.getAttribute('data-company');
      STATE.currentCompany = company;
      renderCompanyRoadmap(company);
    });
  });

  // Init chart toggles
  setupChartToggles();

  // Send Initial chat greeting
  sendMentorGreeting();
});

// --- NAVIGATION & ROUTER ---
function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  const viewPanels = document.querySelectorAll('.view-panel');
  const viewTitle = document.getElementById('view-title');
  const viewSubtitle = document.getElementById('view-subtitle');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const view = item.getAttribute('data-view');
      
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      viewPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === `view-${view}`) {
          panel.classList.add('active');
        }
      });

      // Update Top Bar titles
      if (view === 'dashboard') {
        viewTitle.textContent = "Dashboard Overview";
        viewSubtitle.textContent = "Unified metrics and platform profile sync";
        if (STATE.connected) {
          triggerCountAnimations();
          drawLinearChart();
        }
      } else if (view === 'analytics') {
        viewTitle.textContent = "Advanced Analytics";
        viewSubtitle.textContent = "Detailed rating progress and topic comparisons";
        renderTopicBars();
        if (STATE.connected) {
          drawLinearRatings();
        }
      } else if (view === 'ai-features') {
        viewTitle.textContent = "AI Mentor Insights";
        viewSubtitle.textContent = "Weakness analysis, resume audit and readiness tracking";
        renderReadinessGauge();
        renderDailyPractice();
      } else if (view === 'company-prep') {
        viewTitle.textContent = "Target Company Roadmap";
        viewSubtitle.textContent = "Tailored placement curriculum based on weak topics";
        renderCompanyRoadmap(STATE.currentCompany);
      } else if (view === 'mentor-chat') {
        viewTitle.textContent = "AI Chat Mentor";
        viewSubtitle.textContent = "Ask anything about placement prep, algorithms, or stats";
        scrollToBottom();
      }
    });
  });
}

// --- DATA INITIALIZER & LOADERS ---
function loadData(source, animate = true) {
  // Sync names and profiles
  const sidebarUsername = document.getElementById('sidebar-username');
  if (sidebarUsername) sidebarUsername.textContent = source.username;
  const sidebarUserLevel = document.getElementById('sidebar-user-level');
  if (sidebarUserLevel) sidebarUserLevel.textContent = STATE.connected ? "Premium Coding Member" : "Guest Account";
  
  // Set Input values
  document.getElementById('input-leetcode').value = source.leetcodeUser;
  document.getElementById('input-codeforces').value = source.cfUser;
  document.getElementById('input-codechef').value = source.chefUser;
  document.getElementById('input-github').value = source.githubUser;
  document.getElementById('input-gfg').value = source.gfgUser;

  // Set Local State
  STATE.username = source.username;
  STATE.solved = { ...source.solved };
  STATE.ratings = { ...source.ratings };
  STATE.activeDays = source.activeDays;
  STATE.acceptanceRate = source.acceptanceRate;
  STATE.readinessScore = source.readinessScore;
  STATE.streak = source.streak || 0;
  STATE.submissionCalendar = source.submissionCalendar || null;
  if (source.topicsSolved) {
    STATE.topics = source.topicsSolved;
  }
  document.getElementById('header-streak').textContent = `${STATE.streak} Day Streak`;

  // Update real mock analytics text
  const elTrendSolved = document.getElementById('trend-solved');
  if (elTrendSolved) elTrendSolved.innerHTML = STATE.connected ? `<i class="fa-solid fa-arrow-up-long"></i> Live Sync` : ``;
  
  const elTrendRating = document.getElementById('trend-rating');
  if (elTrendRating) {
     const rank = STATE.connected ? (source.platforms?.find(p=>p.id==='codeforces')?.metrics?.Rank || 'Active Profile') : '';
     elTrendRating.textContent = rank;
  }
  
  const elTrendAcc = document.getElementById('trend-acceptance');
  if (elTrendAcc) elTrendAcc.innerHTML = STATE.connected ? `<i class="fa-solid fa-arrow-up-long"></i> Active Now` : ``;

  // Render stats counters
  if (animate) {
    triggerCountAnimations();
  } else {
    document.getElementById('stat-solved').textContent = source.solved.total;
    document.getElementById('stat-max-rating').textContent = source.ratings.codechef || source.ratings.leetcode || source.ratings.codeforces || 0;
    document.getElementById('stat-acceptance').textContent = source.acceptanceRate + "%";
    document.getElementById('stat-active-days').textContent = source.activeDays;
  }

  // Draw Heatmap and Charts
  updateHeatmapGlow(STATE.connected);
  drawLinearChart();
  renderPlatformCards(source.platforms);
  
  // Trigger AI to generate background insights
  if (STATE.connected) {
    fetchAIDynamicInsights();
  }
  renderContestHistory(source.contests);
  renderTopicBars();
  renderReadinessGauge();
  renderDailyPractice();
  renderCompanyRoadmap(STATE.currentCompany);
  updateAIReviewText();
}

async function loadDemoData() {
  document.getElementById('sync-status').innerHTML = '<i class="fa-solid fa-spinner fa-spin text-accent"></i> Connecting...';
  try {
    const res = await fetch('http://localhost:3000/api/load-demo', { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      STATE.connected = true;
      document.getElementById('sync-status').innerHTML = '<i class="fa-solid fa-circle-check text-success"></i> Connected';
      const sidebarAvatar = document.getElementById('sidebar-avatar');
      if (sidebarAvatar) sidebarAvatar.src = 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=120&auto=format&fit=crop';
      loadData(data.data, true);
      showToast("Sample data profiles connected successfully!");
      setTimeout(() => { drawLinearRatings(); }, 100);
    }
  } catch(e) {
    showToast("Error loading demo data", "danger");
  }
}

async function handleProfileSync() {
  const lc = document.getElementById('input-leetcode').value.trim();
  const cf = document.getElementById('input-codeforces').value.trim();
  const gh = document.getElementById('input-github').value.trim();
  const cc = document.getElementById('input-codechef').value.trim();
  const gfg = document.getElementById('input-gfg').value.trim();

  if (!lc && !cf && !gh && !cc && !gfg) {
    showToast("Please enter at least one platform handle", "warning");
    return;
  }

  document.getElementById('sync-status').innerHTML = '<i class="fa-solid fa-spinner fa-spin text-accent"></i> Connecting APIs...';
  
  try {
    const res = await fetch('http://localhost:3000/api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ leetcode: lc, github: gh, codeforces: cf, codechef: cc, gfg: gfg })
    });
    const result = await res.json();
    if (result.success) {
      STATE.connected = true;
      document.getElementById('sync-status').innerHTML = '<i class="fa-solid fa-circle-check text-success"></i> Synchronized';
      loadData(result.data, true);
      showToast("APIs fetched successfully! Metrics synthesized.");
      setTimeout(() => drawLinearRatings(), 100);
    } else {
      document.getElementById('sync-status').innerHTML = '<i class="fa-solid fa-circle-xmark text-danger"></i> Failed';
      showToast(result.message || "Failed to sync profiles", "danger");
    }
  } catch(e) {
    document.getElementById('sync-status').innerHTML = '<i class="fa-solid fa-circle-xmark text-danger"></i> Error';
    showToast("Error syncing profiles", "danger");
  }
}

// --- COUNT UP ANIMATIONS ---
function triggerCountAnimations() {
  animateCounter('stat-solved', STATE.solved.total, 1000);
  
  const maxRating = Math.max(STATE.ratings.leetcode, STATE.ratings.codeforces, STATE.ratings.codechef);
  animateCounter('stat-max-rating', maxRating, 1200);
  animateCounter('stat-active-days', STATE.activeDays, 1000);

  // Animate acceptance percentage decimal
  let start = 0;
  const end = parseFloat(STATE.acceptanceRate) || 0;
  const duration = 1000;
  if (end === 0) {
    document.getElementById('stat-acceptance').textContent = "0%";
    return;
  }
  const range = end - start;
  let current = start;
  const increment = range / (duration / 16);
  const timer = setInterval(() => {
    current += increment;
    if (current >= end) {
      current = end;
      clearInterval(timer);
    }
    document.getElementById('stat-acceptance').textContent = current.toFixed(1) + "%";
  }, 16);
}

function animateCounter(id, target, duration) {
  const el = document.getElementById(id);
  if (!el) return;
  
  let start = 0;
  if (target === 0) {
    el.textContent = "0";
    return;
  }
  
  const range = target - start;
  let current = start;
  const increment = target > start ? Math.ceil(range / (duration / 16)) : -Math.ceil(Math.abs(range) / (duration / 16));
  
  const timer = setInterval(() => {
    current += increment;
    if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current;
  }, 16);
}

// --- CONSISTENCY HEATMAP GENERATOR ---
function initConsistencyHeatmap() {
  const container = document.getElementById('consistency-heatmap');
  if (!container) return;
  container.innerHTML = '';

  // Generate 52 weeks * 7 days grid squares
  const totalSquares = 53 * 7;
  for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement('div');
    square.classList.add('heatmap-square', 'level-0');
    
    // Add tooltip info
    const date = new Date();
    date.setDate(date.getDate() - (totalSquares - i));
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    
    square.setAttribute('title', `${dateStr}: No submissions`);
    container.appendChild(square);
  }
}

function updateHeatmapGlow(isConnected) {
  const squares = document.querySelectorAll('.heatmap-square');
  let subMap = {};
  if (isConnected && STATE.submissionCalendar) {
     try {
       const cal = JSON.parse(STATE.submissionCalendar);
       for (const ts in cal) {
          const d = new Date(parseInt(ts) * 1000);
          const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
          subMap[dateStr] = cal[ts];
       }
     } catch(e) { console.error(e); }
  }

  squares.forEach((square, idx) => {
    square.className = 'heatmap-square'; // Reset level class
    
    if (!isConnected) {
      square.classList.add('level-0');
      return;
    }
    
    const titleText = square.getAttribute('title').split(':')[0];
    let submissions = subMap[titleText] || 0;
    
    if (!STATE.submissionCalendar) {
       const rand = Math.random();
       if (rand > 0.85) submissions = 10;
       else if (rand > 0.6) submissions = 5;
       else if (rand > 0.35) submissions = 2;
       else if (rand > 0.15) submissions = 1;
       else submissions = 0;
    }

    let level = 0;
    if (submissions >= 10) level = 4;
    else if (submissions >= 5) level = 3;
    else if (submissions >= 2) level = 2;
    else if (submissions >= 1) level = 1;

    square.classList.add(`level-${level}`);
    const displaySub = submissions === 0 ? 'No' : submissions;
    square.setAttribute('title', `${titleText}: ${displaySub} submissions`);
  });
}

// --- SVG DIFFICULTY DONUT CHART ---
// --- LINEAR DIFFICULTY CHART ---
function drawLinearChart() {
  const total = STATE.solved.total;
  const easy = STATE.solved.easy;
  const medium = STATE.solved.medium;
  const hard = STATE.solved.hard;

  // Mount HTML Elements
  const elTotal = document.getElementById('linear-lbl-total');
  const elEasyLbl = document.getElementById('linear-lbl-easy');
  const elMedLbl = document.getElementById('linear-lbl-medium');
  const elHardLbl = document.getElementById('linear-lbl-hard');

  const barEasy = document.getElementById('linear-bar-easy');
  const barMed = document.getElementById('linear-bar-medium');
  const barHard = document.getElementById('linear-bar-hard');

  if (!elTotal) return;

  // Set Labels
  elEasyLbl.textContent = easy;
  elMedLbl.textContent = medium;
  elHardLbl.textContent = hard;
  elTotal.textContent = total;

  // If no stats connected
  if (total === 0) {
    barEasy.style.width = '0%';
    barMed.style.width = '0%';
    barHard.style.width = '0%';
    return;
  }

  // Calculate percentages based on maximum (so the largest bar is full width, or just based on total to show relative proportion)
  // Typically linear difficulty bars on Leetcode show percentage relative to total solved for that difficulty, 
  // but showing it as a percentage of `total` works well too. Let's just scale the maximum to 100% for better visual.
  const maxSolved = Math.max(easy, medium, hard, 1);
  const pctEasy = (easy / maxSolved) * 100;
  const pctMed = (medium / maxSolved) * 100;
  const pctHard = (hard / maxSolved) * 100;

  // Animate bars
  setTimeout(() => {
    barEasy.style.width = `${pctEasy}%`;
    barMed.style.width = `${pctMed}%`;
    barHard.style.width = `${pctHard}%`;
  }, 100);
}

// --- PLATFORM CARDS RENDERER ---
function renderPlatformCards(platforms) {
  const container = document.getElementById('platform-cards-container');
  if (!container) return;
  container.innerHTML = '';

  platforms.forEach(plat => {
    const card = document.createElement('div');
    card.classList.add('card', 'platform-card', `connected-${plat.id}`);
    
    let metricsHtml = '';
    for (const [key, val] of Object.entries(plat.metrics)) {
      metricsHtml += `
        <div class="platform-stat-row">
          <span class="lbl">${key}</span>
          <span class="val">${val}</span>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="platform-card-header">
        <span class="platform-title"><i class="${plat.icon}"></i> ${plat.name}</span>
        <span class="badge ${plat.user === 'Not Connected' ? 'badge-danger' : 'badge-accent'}">${plat.user}</span>
      </div>
      <div class="platform-stats-list">
        ${metricsHtml}
      </div>
    `;
    container.appendChild(card);
  });
}

// --- CONTEST HISTORY TABLE RENDERER ---
function renderContestHistory(contests) {
  const tbody = document.getElementById('contest-table-body');
  if (!tbody) return;
  tbody.innerHTML = '';

  if (contests.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center text-muted" style="padding: 2rem;">No contest history synchronized. Sync accounts to load history.</td>
      </tr>
    `;
    return;
  }

  contests.forEach(contest => {
    const changeClass = contest.ratingChange.startsWith('+') ? 'text-success' : 'text-danger';
    const platIcon = contest.platform === 'LeetCode' ? 'fa-code text-leetcode' : (contest.platform === 'Codeforces' ? 'fa-award text-codeforces' : 'fa-solid fa-utensils text-orange');
    
    const row = document.createElement('tr');
    row.innerHTML = `
      <td class="text-bold"><i class="${platIcon}"></i> ${contest.platform}</td>
      <td>${contest.contest}</td>
      <td class="font-mono">${contest.rank}</td>
      <td class="font-mono ${changeClass}">${contest.ratingChange}</td>
      <td class="font-mono text-bold">${contest.currentRating}</td>
      <td><span class="badge ${contest.category === 'Outstanding' || contest.category === 'Excellent' ? 'badge-success' : 'badge-accent'}">${contest.category}</span></td>
    `;
    tbody.appendChild(row);
  });
}

// --- LINEAR RATING DRAW ---
function drawLinearRatings() {
  const lblCF = document.getElementById('adv-rating-lbl-cf');
  const barCF = document.getElementById('adv-rating-bar-cf');
  
  const lblLC = document.getElementById('adv-rating-lbl-lc');
  const barLC = document.getElementById('adv-rating-bar-lc');
  
  const lblCC = document.getElementById('adv-rating-lbl-cc');
  const barCC = document.getElementById('adv-rating-bar-cc');

  if (!lblCF) return;

  if (!STATE.connected) {
    lblCF.textContent = 'Unrated'; barCF.style.width = '0%';
    lblLC.textContent = 'Unrated'; barLC.style.width = '0%';
    lblCC.textContent = 'Unrated'; barCC.style.width = '0%';
    return;
  }

  // Codeforces
  const rCF = STATE.ratings.codeforces || 0;
  lblCF.textContent = rCF > 0 ? rCF : 'Unrated';
  setTimeout(() => { barCF.style.width = rCF > 0 ? Math.min(100, (rCF / 4000) * 100) + '%' : '0%'; }, 100);

  // LeetCode
  const rLC = STATE.ratings.leetcode || 0;
  lblLC.textContent = rLC > 0 ? rLC : 'Unrated';
  setTimeout(() => { barLC.style.width = rLC > 0 ? Math.min(100, (rLC / 4000) * 100) + '%' : '0%'; }, 100);

  // CodeChef
  const rCC = STATE.ratings.codechef || 0;
  lblCC.textContent = rCC > 0 ? rCC : 'Unrated';
  setTimeout(() => { barCC.style.width = rCC > 0 ? Math.min(100, (rCC / 3500) * 100) + '%' : '0%'; }, 100);
}

function setupChartToggles() {
  // Deprecated since rating UI is now linear
}

// --- TOPIC BARS LIST RENDERER ---
function renderTopicBars() {
  const container = document.getElementById('topic-bars-list');
  if (!container) return;
  container.innerHTML = '';

  const topicsSource = STATE.connected ? DEMO_DATA.topicsSolved : STATE.topics;

  topicsSource.forEach(topic => {
    const row = document.createElement('div');
    row.classList.add('topic-bar-row');
    row.innerHTML = `
      <div class="topic-bar-header">
        <span class="name">${topic.name}</span>
        <span class="val font-mono">${STATE.connected ? `${topic.solved} Solved` : `${topic.percentage}%`}</span>
      </div>
      <div class="topic-bar-bg">
        <div class="topic-bar-fill" style="width: 0%" data-pct="${topic.percentage}"></div>
      </div>
    `;
    container.appendChild(row);
  });

  // Trigger filling animation after DOM paint
  setTimeout(animateTopicBars, 100);
}

function animateTopicBars() {
  const fills = document.querySelectorAll('.topic-bar-fill');
  fills.forEach(fill => {
    const pct = fill.getAttribute('data-pct');
    fill.style.width = pct + '%';
  });
}

// --- AI PERFORMANCE REVIEW TEXT ---
function updateAIReviewText() {
  const el = document.getElementById('ai-performance-text');
  if (!el) return;

  if (!STATE.connected) {
    el.innerHTML = `
      <p><i class="fa-solid fa-lock text-accent"></i> Connect your coding accounts to unlock personalized AI Performance Reviews.</p>
      <p>CodeProfile AI analyzes your cross-platform statistics to highlight topic proficiencies, streak patterns, and placement interview readiness scores.</p>
    `;
    return;
  }

  el.innerHTML = `
    <p>You have solved <strong>1,025 problems</strong> across LeetCode, Codeforces, CodeChef, and GeeksforGeeks. Your consistency index is <strong>Outstanding</strong> with a 214-day activity record.</p>
    
    <p><i class="fa-solid fa-triangle-exclamation text-warning"></i> <strong>Critical Weak Gaps Detected:</strong><br>
    Your <strong>Graph Theory</strong> (BFS, DFS, Dijkstra, Union-Find) and <strong>Dynamic Programming</strong> (Knapsack, Matrix grids) competencies show significantly lower problem densities compared to Arrays & Strings. You have solved 240 questions in Arrays but only 55 in DP.</p>

    <p><i class="fa-solid fa-chart-line text-teal"></i> <strong>Contest Impact:</strong><br>
    Contest analytics reveal your rating drops on Codeforces whenever DP or Graph questions appear in problem C. Solving these will push you from Specialist to Expert rating.</p>

    <p><i class="fa-solid fa-circle-check text-success"></i> <strong>Strong Categories:</strong><br>
    Excellent grasp of sliding window arrays, binary search techniques, and standard recursion layouts.</p>
  `;
}

async function refreshAIReview() {
  const el = document.getElementById('ai-performance-text');
  if (!el) return;

  if (!STATE.connected) {
    showToast("Please connect coding profiles first", "warning");
    return;
  }

  el.innerHTML = `<p><i class="fa-solid fa-spinner fa-spin text-accent"></i> CodeProfile RAG pipeline processing your submissions database...</p>`;
  
  try {
    const res = await fetch('http://localhost:5000/api/insights/regenerate', { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stats: { solved: STATE.solved, ratings: STATE.ratings, streak: STATE.streak } })
    });
    const data = await res.json();
    if (data.success) {
      el.innerHTML = data.review;
      showToast("AI Review updated successfully!");
    }
  } catch (e) {
    showToast("Error regenerating AI review", "danger");
  }
}

// --- INTERVIEW READINESS GAUGE & STARS ---
function renderReadinessGauge() {
  const stroke = document.getElementById('readiness-stroke');
  const textVal = document.getElementById('readiness-score-text');

  if (!stroke || !textVal) return;

  const targetScore = STATE.connected ? STATE.readinessScore : 0;
  
  // Animate circular stroke
  // Circumference is 2 * PI * R = 2 * 3.14159 * 42 = 263.8
  const strokeLength = 263.8;
  const offset = strokeLength * (1 - targetScore / 100);
  
  stroke.style.strokeDashoffset = offset;
  
  // Set Score numbers
  textVal.textContent = targetScore + "%";

  // Set Company Stars
  renderCompanyStars('stars-google', STATE.connected ? 3 : 0);
  renderCompanyStars('stars-amazon', STATE.connected ? 4 : 0);
  renderCompanyStars('stars-microsoft', STATE.connected ? 3 : 0);
  renderCompanyStars('stars-tcs', STATE.connected ? 5 : 0);

}

function renderCompanyStars(id, rating) {
  const container = document.getElementById(id);
  if (!container) return;
  container.innerHTML = '';

  for (let i = 1; i <= 5; i++) {
    const star = document.createElement('i');
    if (i <= rating) {
      star.className = 'fa-solid fa-star';
    } else {
      star.className = 'fa-regular fa-star text-muted';
    }
    container.appendChild(star);
  }
}

// --- DAILY PRACTICE PROBLEM CARD ---
function renderDailyPractice() {
  const container = document.getElementById('practice-problems-list');
  if (!container) return;
  container.innerHTML = '';

  if (!STATE.connected) {
    container.innerHTML = `
      <div class="text-center text-muted" style="padding: 1.5rem 0;">
        <i class="fa-solid fa-lock" style="font-size: 1.5rem; margin-bottom: 0.5rem; display: block;"></i>
        Connect accounts to generate custom daily practice plans.
      </div>
    `;
    updatePracticeProgress();
    return;
  }

  STATE.dailyPractice.forEach(prob => {
    const item = document.createElement('div');
    item.classList.add('practice-item');
    if (prob.completed) item.classList.add('completed');
    
    const diffClass = prob.diff === 'Easy' ? 'diff-easy' : (prob.diff === 'Medium' ? 'diff-medium' : 'diff-hard');

    item.innerHTML = `
      <div class="practice-checkbox">
        ${prob.completed ? '<i class="fa-solid fa-check"></i>' : ''}
      </div>
      <div class="practice-details">
        <h5>${prob.title}</h5>
        <div class="practice-tags">
          <span class="tag-difficulty ${diffClass}">${prob.diff}</span>
          <span class="tag-topic">• ${prob.topic}</span>
          <span class="tag-platform">• ${prob.platform}</span>
        </div>
      </div>
    `;

    // Click handler to toggle problem completion
    item.addEventListener('click', () => {
      prob.completed = !prob.completed;
      item.classList.toggle('completed');
      item.querySelector('.practice-checkbox').innerHTML = prob.completed ? '<i class="fa-solid fa-check"></i>' : '';
      updatePracticeProgress();
    });

    container.appendChild(item);
  });

  updatePracticeProgress();
}

function updatePracticeProgress() {
  const total = STATE.connected ? STATE.dailyPractice.length : 0;
  const completed = STATE.connected ? STATE.dailyPractice.filter(p => p.completed).length : 0;

  const lbl = document.getElementById('practice-progress-lbl');
  const fill = document.getElementById('practice-progress-bar');

  if (lbl) {
    lbl.textContent = `Completed: ${completed}/${total}`;
  }
  if (fill) {
    const pct = total === 0 ? 0 : (completed / total) * 100;
    fill.style.width = pct + '%';
  }
}

// --- COMPANY ROADMAP TIMELINE RENDERER ---
async function renderCompanyRoadmap(company) {
  const container = document.getElementById('company-roadmap-timeline');
  const rStats = document.getElementById('roadmap-completion-lbl');
  if (!container) return;

  container.innerHTML = '<div style="text-align:center; padding: 2rem;"><i class="fa-solid fa-spinner fa-spin text-accent"></i> Loading roadmap...</div>';

  const metaName = document.getElementById('comp-meta-name');
  const metaDesc = document.getElementById('comp-meta-desc');

  try {
    const res = await fetch(`http://localhost:3000/api/roadmaps/${company}`);
    const data = await res.json();
    
    if (data.success) {
      const steps = data.roadmap;
      const completions = data.progress || [false, false, false, false];

      if (company === 'google') {
        metaName.textContent = "Google Placement Prep";
        metaDesc.textContent = "Focuses heavily on advanced graphs (BFS, DFS, Dijkstra, Union-Find), multi-dimensional matrix structures, dynamic programming sequences, and scalable layouts. Rating threshold: LeetCode ~1900+.";
      } else if (company === 'amazon') {
        metaName.textContent = "Amazon Placement Prep";
        metaDesc.textContent = "Requires robust speed in Tree traversals (LCA, BST validation), arrays (sliding windows, two-pointers), HashMaps, priority heaps, and basic BFS/DFS matrix cell queries.";
      } else if (company === 'microsoft') {
        metaName.textContent = "Microsoft Placement Prep";
        metaDesc.textContent = "Focuses on linear sorting array cuts, stack expressions, linked-lists, and standard backtracking layouts (Word Search, Permutations).";
      } else {
        metaName.textContent = `${company.toUpperCase()} General Prep`;
        metaDesc.textContent = "Requires strong fluency in arrays, matrices, queues, stacks, trees, and core database interactions.";
      }

      container.innerHTML = '';

      steps.forEach((step, weekIdx) => {
        const completed = completions[weekIdx];
        const active = weekIdx === 0 || completions[weekIdx - 1]; // Active if first or previous completed

        const stepEl = document.createElement('div');
        stepEl.classList.add('timeline-step');
        if (completed) stepEl.classList.add('completed');
        if (active) stepEl.classList.add('active');

        // Build subproblems lists
        let problemsHtml = '';
        step.problems.forEach(prob => {
          problemsHtml += `
            <div class="roadmap-prob-item">
              <div class="prob-title"><i class="fa-regular fa-circle-question"></i> ${prob.title}</div>
              <span class="badge ${prob.difficulty === 'Hard' ? 'badge-danger' : 'badge-accent'}">${prob.difficulty}</span>
            </div>
          `;
        });

        stepEl.innerHTML = `
          <div class="timeline-node"></div>
          <div class="timeline-content-wrapper">
            <div class="timeline-step-header">
              <h4>${step.week}: ${step.topic}</h4>
              <button class="btn btn-secondary btn-sm btn-timeline-check">
                ${completed ? '<i class="fa-solid fa-circle-check text-success"></i> Finished' : '<i class="fa-regular fa-circle"></i> Mark Week Done'}
              </button>
            </div>
            <div class="timeline-step-body">
              <p>${step.desc}</p>
              <div class="timeline-problems-list">
                ${problemsHtml}
              </div>
            </div>
          </div>
        `;

        // Click handler to toggle week milestones
        const checkBtn = stepEl.querySelector('.btn-timeline-check');
        checkBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          completions[weekIdx] = !completions[weekIdx];
          STATE.companyProgress[company] = completions;
          
          // Re-render
          renderCompanyRoadmap(company);
          
          // Update overall dashboard ratings slightly to show active feedback loops
          if (completions[weekIdx]) {
            STATE.readinessScore = Math.min(100, STATE.readinessScore + 3);
            showToast(`Week Milestone unlocked! Readiness score improved.`, "success");
          } else {
            STATE.readinessScore = Math.max(82, STATE.readinessScore - 3);
          }
          renderReadinessGauge();
        });

        container.appendChild(stepEl);
      });

      // Update text
      const compCount = completions.filter(Boolean).length;
      rStats.textContent = `${compCount}/4 Weeks Completed`;
    }
  } catch(e) {
    container.innerHTML = '<div style="text-align:center; padding: 2rem; color: var(--crimson);">Failed to load roadmap</div>';
  }
}


// --- AI CHAT MENTOR ENGINE ---
function sendMentorGreeting() {
  const box = document.getElementById('chat-messages-box');
  if (!box) return;

  const bubble = document.createElement('div');
  bubble.classList.add('chat-bubble', 'bubble-mentor');
  
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  bubble.innerHTML = `
    <div class="bubble-meta">
      <i class="fa-solid fa-robot"></i> <span>AI Mentor</span> • <span>${time}</span>
    </div>
    <div class="bubble-content">
      <p>Hello! I am your CodeProfile AI mentor. I monitor your progress, contest performance, and active streak patterns across platforms.</p>
      <p>Ask me anything! For example: 
      <ul>
        <li><em>"What should I learn next?"</em></li>
        <li><em>"Recommend 5 graph questions"</em></li>
        <li><em>"How do I prepare for Google?"</em></li>
      </ul>
      </p>
    </div>
  `;
  box.appendChild(bubble);
}

async function handleChatSubmit() {
  const input = document.getElementById('chat-input-field');
  const query = input.value.trim();
  if (!query) return;

  appendChatBubble('user', query);
  input.value = '';

  const indicator = document.getElementById('chat-typing-indicator');
  indicator.classList.remove('hidden');
  scrollToBottom();

  try {
    const payload = {
      message: query,
      stats: { solved: STATE.solved, ratings: STATE.ratings, streak: STATE.streak, topics: STATE.topics },
      session_id: STATE.username || "default_user"
    };
    
    const res = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    indicator.classList.add('hidden');
    
    if (data.success) {
      if (query.toLowerCase().includes('google')) {
         setTimeout(() => {
           STATE.currentCompany = 'google';
           const pill = document.querySelector('.company-pill[data-company="google"]');
           if (pill) {
             document.querySelectorAll('.company-pill').forEach(p => p.classList.remove('active'));
             pill.classList.add('active');
           }
           renderCompanyRoadmap('google');
           showToast("AI updated Company Prep tab to Google Mode.");
         }, 1000);
      }
      appendChatBubble('mentor', data.response);
      scrollToBottom();
    } else {
      appendChatBubble('mentor', data.response || "Sorry, I am having trouble connecting to my brain right now.");
      scrollToBottom();
    }
  } catch (e) {
    indicator.classList.add('hidden');
    appendChatBubble('mentor', "Sorry, I am having trouble connecting to my brain right now.");
    scrollToBottom();
  }
}

function appendChatBubble(sender, text) {
  const box = document.getElementById('chat-messages-box');
  const bubble = document.createElement('div');
  bubble.classList.add('chat-bubble', `bubble-${sender}`);
  
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const icon = sender === 'mentor' ? '<i class="fa-solid fa-robot"></i>' : '<i class="fa-solid fa-user"></i>';
  const name = sender === 'mentor' ? 'AI Mentor' : 'You';

  // Format link references and basic markdown lists in chat bubble content
  let formattedText = text
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" class="text-accent">$1</a>');

  bubble.innerHTML = `
    <div class="bubble-meta">
      ${icon} <span>${name}</span> • <span>${time}</span>
    </div>
    <div class="bubble-content">
      ${formattedText}
    </div>
  `;
  box.appendChild(bubble);
}

function scrollToBottom() {
  const box = document.getElementById('chat-messages-box');
  if (box) {
    box.scrollTop = box.scrollHeight;
  }
}

// --- UTILITY TOAST NOTIFICATIONS ---
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast-notification');
  const tIcon = document.getElementById('toast-icon');
  const tMsg = document.getElementById('toast-message');

  if (!toast) return;

  tMsg.textContent = message;
  
  if (type === 'success') {
    toast.style.borderColor = 'var(--success-emerald)';
    tIcon.className = 'fa-solid fa-circle-check text-success';
  } else if (type === 'warning') {
    toast.style.borderColor = 'var(--amber)';
    tIcon.className = 'fa-solid fa-circle-exclamation text-warning';
  } else {
    toast.style.borderColor = 'var(--crimson)';
    tIcon.className = 'fa-solid fa-circle-xmark text-danger';
  }

  toast.classList.remove('hidden');

  setTimeout(() => {
    toast.classList.add('hidden');
  }, 4000);
}

// --- DYNAMIC AI GENERATORS ---
async function fetchAIDynamicInsights() {
  const payload = {
    stats: {
      solved: STATE.solved,
      ratings: STATE.ratings,
      streak: STATE.streak,
      topics: STATE.topics
    }
  };

  // 1. Fetch AI Alert for Advanced Analytics
  try {
    const alertRes = await fetch('http://localhost:5000/api/analytics/alert', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const alertData = await alertRes.json();
    if (alertData.success) {
      const alertBox = document.querySelector('.topic-insights-alert p');
      if (alertBox) alertBox.innerHTML = `<strong>${alertData.alert}</strong>`;
    }
  } catch(e) {
    console.error("AI Alert Error", e);
  }

  // 2. Fetch AI Practice Problems for AI Insights Tab
  try {
    const practiceRes = await fetch('http://localhost:5000/api/insights/practice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const practiceData = await practiceRes.json();
    if (practiceData.success && practiceData.practice.length > 0) {
      STATE.dailyPractice = practiceData.practice;
      renderDailyPractice(); // re-render with new AI-generated problems
    }
  } catch(e) {
    console.error("AI Practice Gen Error", e);
  }

  // 3. Automatically fetch the AI Review so the user doesn't have to click the button
  refreshAIReview();
}
