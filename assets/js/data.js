/* ==========================================================================
   PORTFOLIO DATA CONFIGURATION - PREMANGSHU CHATTERJEE
   ========================================================================== */

const portfolioData = {
  personal: {
    name: "PREMANGSHU CHATTERJEE",
    roles: [
      "Coder",
      "Problem Solver",
      "Software Developer",
      "Competitive Programmer",
      "Content Creator"
    ],
    tagline: "Electronics and Computer Science Student @ KIIT",
    bio: [
      "I like building things.",
      "Whether it’s a piece of software, a solution to a difficult problem, or an idea that turns into something people actually use — I enjoy the process of taking something from “what if?” to “it works.”",
      "I’m a Electronics and computer science student at KIIT, currently exploring the world of software development, problem solving. I spend a lot of my time learning, experimenting, breaking things, and figuring out how to build them better.",
      "Outside of code, I’m a sports content creator. Creating content has taught me to think beyond the technical side — to communicate ideas, tell stories, understand people, and create something that connects.",
      "I’m still at the beginning of my journey, but I’m in no rush to skip the process.",
      "Learn. Build. Break. Improve. Repeat.",
      "That’s the journey I’m enjoying."
    ],
    location: "Bhubaneswar, Odisha, India",
    university: "KIIT University, Bhubaneswar",
    degree: "B.Tech in Electronics & Computer Science Engineering (ECSC)",
    profileImage: "assets/images/profile.png",
    email: "premangshuchatterjee966@gmail.com",
    resumeUrl: "assets/Premangshu_cv_aug.pdf"
  },

  cpProfiles: [
    {
      platform: "LeetCode",
      username: "Premangshu",
      logo: "assets/images/leetcode_logo.png",
      color: "#FFA116",
      url: "https://leetcode.com/u/Premangshu/"
    },
    {
      platform: "CodeChef",
      username: "premangshu",
      logo: "assets/images/codechef_logo.png",
      color: "#5B4638",
      url: "https://www.codechef.com/users/premangshu"
    },
    {
      platform: "Codeforces",
      username: "Premangshu",
      logo: "assets/images/codeforces_logo.png",
      color: "#1F8ACB",
      url: "https://codeforces.com/profile/Premangshu"
    }
  ],

  skills: [
    {
      category: "Programming Languages",
      items: [
        { name: "C++", icon: "devicon-cplusplus-plain colored" },
        { name: "Python", icon: "devicon-python-plain colored" },
        { name: "JavaScript", icon: "devicon-javascript-plain colored" },
        { name: "SQL", icon: "fas fa-database" }
      ]
    },
    {
      category: "Libraries & Frameworks",
      items: [
        { name: "Next.js", icon: "devicon-nextjs-original" },
        { name: "React.js", icon: "devicon-react-original colored" },
        { name: "Node.js", icon: "devicon-nodejs-plain colored" },
        { name: "Supabase", icon: "devicon-supabase-plain colored" },
        { name: "NumPy", icon: "devicon-numpy-original colored" },
        { name: "Pandas", icon: "devicon-pandas-original colored" },
        { name: "Matplotlib", icon: "fas fa-chart-line" }
      ]
    },
    {
      category: "Relevant Coursework",
      items: [
        { name: "Data Structures & Algorithms", icon: "fas fa-code-branch" },
        { name: "Object-Oriented Programming", icon: "fas fa-cubes" },
        { name: "DBMS", icon: "fas fa-server" },
        { name: "Operating Systems", icon: "fas fa-desktop" },
        { name: "Computer Networks", icon: "fas fa-network-wired" },
        { name: "System Design", icon: "fas fa-sitemap" }
      ]
    },
    {
      category: "Tools & Platforms",
      items: [
        { name: "Git", icon: "devicon-git-plain colored" },
        { name: "GitHub", icon: "devicon-github-original" },
        { name: "VS Code", icon: "devicon-vscode-plain colored" }
      ]
    }
  ],

  projects: [
    {
      id: "negotix",
      title: "Negotix — AI Negotiation Marketplace",
      category: "fullstack",
      tech: ["Next.js", "TypeScript", "Node.js", "Supabase", "Python"],
      description: "Engineered an AI-powered negotiation platform that automated buyer-seller price discussions using intelligent real-time offer evaluation and dynamic pricing logic.",
      details: [
        "Real-Time E-Commerce Platform: Built Negotix, an online marketplace that brings offline haggling digital via an interactive price slider, dynamic offer-likelihood heatmaps, and micro-animations.",
        "Smart AI Negotiation Engine: Architected automated seller logic in Node.js/Express that instantly accepts, counters, or rejects buyer bids based on hidden threshold margins.",
        "Live WebSocket Ping-Pong: Integrated Socket.io for zero-latency, bidirectional offer updates and negotiation state syncing between buyers and sellers.",
        "High-Urgency Checkout System: Implemented a 10-minute time-locked checkout loop using Redis TTL and synchronized countdown timers to maximize buyer conversion and prevent cart abandonment."
      ],
      github: "https://github.com/Premangshu2906/Negotix",
      demo: "https://negotix.vercel.app/"
    },
    {
      id: "ipl-auction",
      title: "IPL Auction Game — Real-Time Bidding",
      category: "webapp",
      tech: ["JavaScript", "HTML5", "CSS3", "Web Logic"],
      description: "Built a real-time multiplayer IPL auction game where users can bid on real cricket players and create custom teams against AI or other players.",
      details: [
        "Implemented live bidding systems, player management workflows, and automated auction handling.",
        "Designed interactive gameplay experiences simulating real-world IPL player auctions."
      ],
      github: "https://github.com/Premangshu2906/Ipl-auction-game",
      demo: "https://ipl-auction-game-nine.vercel.app/"
    },
    {
      id: "hr-automation",
      title: "HR Timesheet Compliance Automation",
      category: "automation",
      tech: ["Excel Automation", "Notification Pipelines"],
      description: "Developed an HR automation system that analyzed Excel-based attendance and timesheet records to identify compliance gaps and trigger personalized reminder workflows.",
      details: [
        "Implemented rule-based validation and automated email notification pipelines.",
        "Reduced repetitive manual follow-ups and streamlined HR operational workflows."
      ],
      github: "",
      demo: "#"
    }
  ],

  education: [
    {
      title: "Bachelor of Technology in Electronics & Computer Science Engineering (ECSC)",
      institution: "KIIT University, Bhubaneswar",
      period: "Pursuing (3rd Year)"
    },
    {
      title: "Class 12th",
      institution: "Satish Chandra Memorial School, Chakdaha",
      period: "Completed"
    },
    {
      title: "Class 10th (Secondary School)",
      institution: "Convent of Jesus and Mary, Ranaghat",
      period: "Completed"
    }
  ],

  achievements: [
    {
      badge: "National Rank",
      title: "Naukri Young Turks Contest",
      description: "Secured AIR 1558 in the Sales & Marketing Domain and AIR 6123 in the Coding Domain among national-level participants."
    },
    {
      badge: "2nd Prize Winner",
      title: "Hack with Gemini (2025)",
      description: "Developed an AI-powered grading system using Google Gemini for automated answer evaluation and feedback generation."
    },
    {
      badge: "200+ Solved",
      title: "DSA & Competitive Programming",
      description: "Solved 200+ coding problems across LeetCode, Codeforces, and CodeChef to strengthen algorithmic problem-solving skills."
    },
    {
      badge: "1st Prize Winner",
      title: "Winner – “Cracking Beverage Market: Chewy Bites” Competition",
      description: "Conducted consumer research to define pricing, brand positioning, purchase drivers, and target channels, aligning the launch strategy with market insights and financial projections."
    },
    {
      badge: "R&D",
      title: "Enactus KIIT (Project Shaashti & Vedya)",
      description: "Spearheading R&D initiatives developing healthcare-focused social innovation solutions for rural patient monitoring and emergency response."
    }
  ],

  socials: [
    { name: "GitHub", icon: "fab fa-github", url: "https://github.com/Premangshu2906" },
    { name: "LinkedIn", icon: "fab fa-linkedin-in", url: "https://www.linkedin.com/in/premangshuchatterjee/" }
  ]
};
