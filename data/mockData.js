const STATE = {
  connected: false,
  username: 'Aspirant Coding',
  streak: 18,
  maxStreak: 34,
  solved: { total: 0, easy: 0, medium: 0, hard: 0 },
  ratings: { leetcode: 0, codeforces: 0, codechef: 0 },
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
  ratings: { leetcode: 1840, codeforces: 1620, codechef: 1850 },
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

const CHAT_RESPONSES = {
  next: `Based on your unified profiles, your next logical coding steps are:\n1. **Bridge the Graph Deficit**: Since your Graph proficiency is at **28%**, solve 5 basic BFS/DFS questions. Start with *LeetCode 200: Number of Islands*.\n2. **Dynamic Programming Memoization**: Your DP score is **24%**. Don't jump to Hard DP; master the 1D memoization templates on LeetCode first (*Climbing Stairs*, *House Robber*).\n3. **Keep up CF contests**: Your Codeforces streak is great (18 days). Continue participating in Div.3 rounds. Let me know if you want a curated list of topic-wise practice problems!`,
  decreasing: `Contest ratings usually plateau or decrease due to three primary reasons:\n1. **Inefficient Upsolving**: Do you review the problems you couldn't solve during the contest? If not, you are missing out on the key logic gap. Upsolve at least *one* question after every contest.\n2. **Speed on Easy Problems**: If you take 40+ minutes on Problem A and B in Codeforces, your penalty score kills the rating even if you solve C. Practice speed runs on questions rated CF 800 - 1100.\n3. **Weak Advanced Topics**: When Problem C or D involves Graphs or DP, your rating drops because of these gaps. Focus on building core templates. Let's fix your Graph theory templates today!`,
  recommend: `Here are 5 highly recommended LeetCode Medium questions on Graphs, ordered by difficulty:\n1. [Number of Islands](https://leetcode.com/problems/number-of-islands/) - *BFS/DFS Grid traversal*\n2. [Course Schedule](https://leetcode.com/problems/course-schedule/) - *Topological Sort / Cycle Detection*\n3. [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) - *Classic BFS Queue*\n4. [Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/) - *BFS/DFS Graph Coloring*\n5. [Network Delay Time](https://leetcode.com/problems/network-delay-time/) - *Dijkstra Shortest Path*\n\nWhich one would you like to discuss the pseudo-code for first?`,
  google: `To crack a Google Software Engineer Intern or Full-Time Interview:\n- **Rating Expectation**: Aim for LeetCode contest rating **1900+** (Knight) or Codeforces **1600+** (Specialist).\n- **Core Topics**: Google loves **Graph Theory** (Topological Sort, Dijkstra, union-find), **Sliding Window**, and **Advanced DP**.\n- **Interactive Prep Guide**: I have updated your **Company Prep** tab to Google Mode. It includes a custom 4-week calendar containing Segment Trees and dynamic grids. Focus on writing clean code and explaining time complexity!`,
  practice: `According to your weakest topics (Graphs and DP), here is today's practice plan:\n- **Easy Graph**: *Flood Fill* (BFS/DFS Grid Basics)\n- **Medium DP**: *House Robber* (1D state transition)\n- **Medium Graph**: *Course Schedule II* (Topological Sort)\n- **Medium Arrays**: *Product of Array Except Self* (Prefix/Suffix array logic)\n- **Hard DP**: *Edit Distance* (2D Grid Alignment)\n\nCheck off these problems in the **Daily Practice Problems** dashboard card in the **AI Insights** tab as you solve them!`
};

module.exports = { STATE, DEMO_DATA, INITIAL_DATA, COMPANY_ROADMAPS, CHAT_RESPONSES };
