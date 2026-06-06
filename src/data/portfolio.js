// Central source of truth for portfolio content.
// Keeps components clean and makes future edits trivial.

export const profile = {
  name: 'Shyam Ghetiya',
  title: 'Software Engineer',
  tagline:
    'Building scalable applications, intelligent systems, and high-performance software solutions.',
  roles: [
    'Software Engineer',
    'Full Stack Developer',
    'Backend Developer',
    'AI Application Developer',
  ],
  email: 'shyamghetiya1035@gmail.com',
  phone: '+91-9664758177',
  location: 'India',
  links: {
    github: 'https://github.com/Shyam-Ghetiya',
    linkedin: 'https://www.linkedin.com/in/shyam-ghetiya-96060a257/',
    leetcode: 'https://leetcode.com/u/shyamghetiya1035/',
    codeforces: 'https://codeforces.com/profile/Shyam_CG_1035',
    codechef: 'https://www.codechef.com/users/shyamghetiya10',
    gfg: 'https://www.geeksforgeeks.org/profile/shyam_ghetiya?tab=activity',
    instagram: 'https://www.instagram.com/shyamghetiya1035/',
    resume: '/resume.pdf',
  },
}

export const about = {
  intro:
    "I'm a Software Engineer passionate about building scalable systems and solving real-world engineering problems. I love turning complex requirements into clean, production-grade software.",
  paragraphs: [
    'I design and ship production-grade backend services — from third-party integrations and webhook architectures to performance-critical APIs that hold up under real traffic.',
    'I build AI applications using modern tooling like LangChain, LangGraph, RAG pipelines and MCP, alongside full-stack web development with the React + Node ecosystem.',
    'My foundations run deep: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and REST API design inform every line I write.',
  ],
  highlights: [
    'Scalable backend services & system design',
    'Production-grade third-party integrations',
    'AI applications: RAG, LangGraph, MCP',
    'Strong CS fundamentals — DSA, OOP, DBMS, OS',
  ],
}

export const experience = [
  {
    role: 'Software Engineer Intern',
    company: 'FLITS',
    product: 'Shopify Loyalty & Store Credit Platform',
    period: 'Present',
    location: 'Remote',
    summary:
      'Engineering scalable backend services and integrations for a Shopify loyalty & store-credit platform serving merchants at scale.',
    highlights: [
      'Built and maintained third-party integrations across the Shopify ecosystem',
      'Worked with GraphQL APIs for efficient data access and mutations',
      'Used Redis for caching & low-latency reads on high-traffic endpoints',
      'Developed serverless workflows with AWS Lambda',
      'Designed asynchronous pipelines using Amazon SQS',
      'Implemented OTP authentication systems for secure access',
      'Hardened endpoints with AWS WAF security rules',
      'Drove performance optimization across critical paths',
      'Architected reliable webhook handling for real-time events',
      'Contributed to scalable backend development practices',
    ],
    stack: ['Shopify', 'GraphQL', 'Redis', 'AWS Lambda', 'Amazon SQS', 'AWS WAF', 'Node.js'],
  },
]

export const skillGroups = [
  {
    title: 'Languages',
    accent: 'from-indigo-500/20 to-indigo-500/5',
    skills: ['C++', 'C', 'JavaScript', 'Python', 'SQL'],
  },
  {
    title: 'Frontend',
    accent: 'from-cyan-500/20 to-cyan-500/5',
    skills: ['React.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    accent: 'from-emerald-500/20 to-emerald-500/5',
    skills: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    title: 'Databases',
    accent: 'from-amber-500/20 to-amber-500/5',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL'],
  },
  {
    title: 'Cloud & Tools',
    accent: 'from-fuchsia-500/20 to-fuchsia-500/5',
    skills: ['AWS Lambda', 'AWS WAF', 'Git', 'GitHub', 'Postman', 'VS Code'],
  },
  {
    title: 'AI & Modern Dev',
    accent: 'from-rose-500/20 to-rose-500/5',
    skills: ['LangChain', 'LangGraph', 'MCP', 'FAISS', 'RAG Systems'],
  },
  {
    title: 'Core Concepts',
    accent: 'from-sky-500/20 to-sky-500/5',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'REST APIs',
      'System Design Fundamentals',
    ],
  },
]

export const projects = [
  {
    name: 'Nexa AI Chatbot',
    blurb: 'Multi-tenant, context-aware AI chatbot platform with RAG and real-time streaming.',
    description:
      'A production-grade multi-tenant AI chatbot platform. Nexa routes queries intelligently, maintains context-aware memory across conversations, and grounds responses with a RAG architecture powered by FAISS. It integrates external tools via MCP and streams responses in real time with secure JWT auth.',
    tech: ['Python', 'FastAPI', 'React', 'MongoDB', 'LangGraph', 'LangChain', 'FAISS'],
    features: [
      'Multi-tenant architecture',
      'Intelligent routing',
      'Context-aware memory',
      'MCP integrations',
      'RAG architecture',
      'JWT authentication',
      'Real-time streaming',
    ],
    github: 'https://github.com/Shyam-Ghetiya',
    demo: '#',
    gradient: 'from-indigo-600 via-violet-600 to-fuchsia-600',
    emoji: '🤖',
  },
  {
    name: 'stayEazy',
    blurb: 'Full-stack hotel booking system with search, reviews, and an admin dashboard.',
    description:
      'A complete hotel booking experience. stayEazy lets users search and filter hotels, manage bookings end-to-end, and leave reviews — backed by a secure JWT auth flow and a full admin dashboard for managing inventory and reservations.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    features: [
      'JWT authentication',
      'Hotel booking flow',
      'Search & filtering',
      'Booking management',
      'Review system',
      'Admin dashboard',
    ],
    github: 'https://github.com/Shyam-Ghetiya',
    demo: '#',
    gradient: 'from-cyan-600 via-sky-600 to-blue-600',
    emoji: '🏨',
  },
  {
    name: 'BankDB',
    blurb: 'A normalized banking database with BCNF schema design and strong data integrity.',
    description:
      'A relational banking database engineered for correctness. BankDB models core banking operations on a fully BCNF-normalized schema, with carefully designed constraints that guarantee data integrity and an optimized layout for efficient queries.',
    tech: ['PostgreSQL'],
    features: [
      'BCNF normalization',
      'Banking operations',
      'Optimized schema design',
      'Data integrity constraints',
    ],
    github: 'https://github.com/Shyam-Ghetiya',
    demo: '#',
    gradient: 'from-emerald-600 via-teal-600 to-green-600',
    emoji: '🏦',
  },
  {
    name: 'BookVerse',
    blurb: 'OOP-driven library management system in C++ with role-based access.',
    description:
      'A C++ library management system showcasing clean object-oriented design. BookVerse supports admin and student roles, full book borrowing workflows, and persistent history tracking through file handling.',
    tech: ['C++', 'OOP', 'File Handling'],
    features: [
      'Library management',
      'Admin & student roles',
      'Book borrowing',
      'History tracking',
    ],
    github: 'https://github.com/Shyam-Ghetiya',
    demo: '#',
    gradient: 'from-amber-600 via-orange-600 to-red-600',
    emoji: '📚',
  },
]

export const achievements = [
  {
    title: 'Codeforces Specialist',
    detail: 'Max Rating 1417',
    icon: 'Trophy',
    color: 'text-cyan-300',
    ring: 'ring-cyan-400/30',
    url: profile.links.codeforces,
  },
  {
    title: 'LeetCode Knight',
    detail: 'Max Rating 1907',
    icon: 'Swords',
    color: 'text-amber-300',
    ring: 'ring-amber-400/30',
    url: profile.links.leetcode,
  },
  {
    title: 'CodeChef 3★',
    detail: 'Max Rating 1649',
    icon: 'ChefHat',
    color: 'text-orange-300',
    ring: 'ring-orange-400/30',
    url: profile.links.codechef,
  },
  {
    title: '1500+ Problems Solved',
    detail: 'DSA & Competitive Programming',
    icon: 'Target',
    color: 'text-indigo-300',
    ring: 'ring-indigo-400/30',
  },
  {
    title: 'Top Contest Rankings',
    detail: 'Multiple competitive contests',
    icon: 'Medal',
    color: 'text-fuchsia-300',
    ring: 'ring-fuchsia-400/30',
  },
  {
    title: 'GeeksforGeeks',
    detail: 'Active problem solver',
    icon: 'Code2',
    color: 'text-emerald-300',
    ring: 'ring-emerald-400/30',
    url: profile.links.gfg,
  },
]

export const stats = [
  { label: 'Problems Solved', value: 1500, suffix: '+' },
  { label: 'Projects Built', value: 8, suffix: '+' },
  { label: 'Technologies Used', value: 25, suffix: '+' },
  { label: 'Years of Coding', value: 4, suffix: '+' },
]

// Competitive programming judges.
export const competitiveProfiles = [
  {
    name: 'LeetCode',
    handle: 'Knight • 1907',
    url: profile.links.leetcode,
    icon: 'Code2',
    stat: 'Max Rating 1907',
    gradient: 'from-amber-500/20 to-yellow-700/10',
  },
  {
    name: 'Codeforces',
    handle: 'Specialist • 1417',
    url: profile.links.codeforces,
    icon: 'Cpu',
    stat: 'Max Rating 1417',
    gradient: 'from-cyan-500/20 to-cyan-700/10',
  },
  {
    name: 'CodeChef',
    handle: '3★ • 1649',
    url: profile.links.codechef,
    icon: 'ChefHat',
    stat: 'Max Rating 1649',
    gradient: 'from-orange-500/20 to-orange-700/10',
  },
  {
    name: 'GeeksforGeeks',
    handle: 'shyam_ghetiya',
    url: profile.links.gfg,
    icon: 'Braces',
    stat: 'Active problem solver',
    gradient: 'from-emerald-500/20 to-green-700/10',
  },
]

// Web presence & social.
export const socialProfiles = [
  {
    name: 'LinkedIn',
    handle: 'shyam-ghetiya',
    url: profile.links.linkedin,
    icon: 'Linkedin',
    stat: 'Professional network',
    gradient: 'from-blue-500/20 to-blue-700/10',
  },
  {
    name: 'Email',
    handle: profile.email,
    // Gmail web compose (works without a desktop mail client).
    url: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`,
    icon: 'Mail',
    stat: 'Drop me a line',
    gradient: 'from-rose-500/20 to-red-700/10',
  },
  {
    name: 'GitHub',
    handle: '@Shyam-Ghetiya',
    url: profile.links.github,
    icon: 'Github',
    stat: 'Open source & projects',
    gradient: 'from-slate-500/20 to-slate-700/10',
  },
  {
    name: 'Instagram',
    handle: '@shyamghetiya1035',
    url: profile.links.instagram,
    icon: 'Instagram',
    stat: 'Behind the scenes',
    gradient: 'from-pink-500/20 to-fuchsia-700/10',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]
