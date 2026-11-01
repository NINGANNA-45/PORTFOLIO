// ============================================================
//  CENTRAL PORTFOLIO CONFIGURATION
//  Edit this file to update all personal data across the site
// ============================================================

export const personalInfo = {
  name: 'NINGANNA PUNDALIK',
  displayName: 'Ninganna Pundalik',
  firstName: 'NINGANNA',
  initials: 'NP',
  tagline: 'Building Ideas Into Reality.',
  taglineHighlight: 'Ideas Into Reality',
  intro:
    "B.Tech CSE student focused on full-stack development, Data Structures & Algorithms, and building practical software — from interactive web apps to data-driven tools.",
  aboutMe:
    "I'm a B.Tech Computer Science Engineering student who believes the best way to learn is to build. My foundation in Data Structures & Algorithms shapes how I approach problems — analytically and systematically. I have hands-on experience developing full-stack applications using React, Node.js, Express.js, and SQLite, and I enjoy working across the entire development stack. I'm also actively exploring AI/ML concepts and their real-world applications. My goal is to continuously sharpen my technical skills, write clean maintainable code, and contribute to projects that create real impact.",
  email: 'shirashyadpundalik@gmail.com',
  isAvailableForInternship: true,
  availabilityLabel: 'Open for Internships',
  // Place your resume PDF at public/resume.pdf to enable download
  resumeUrl: '/resume.pdf',
};

export const socialLinks = {
  github: 'https://github.com/NINGANNA-45',
  leetcode: 'https://leetcode.com/u/NINGANNA_45/',
  linkedin: 'https://www.linkedin.com/in/ninganna-50a8b5337/',
  email: 'mailto:shirashyadpundalik@gmail.com',
};

export const interests = [
  'Problem Solving',
  'Data Structures & Algorithms',
  'Software Development',
  'AI/ML Exploration',
  'Continuous Learning',
];

export const skills = [
  { name: 'Java', category: 'Language' },
  { name: 'Python', category: 'Language' },
  { name: 'JavaScript', category: 'Language' },
  { name: 'HTML5', category: 'Frontend' },
  { name: 'CSS3', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'FastAPI', category: 'Backend' },
  { name: 'REST APIs', category: 'Backend' },
  { name: 'SQL', category: 'Database' },
  { name: 'SQLite', category: 'Database' },
  { name: 'Git', category: 'Tool' },
  { name: 'GitHub', category: 'Tool' },
  { name: 'DSA', category: 'Core CS' },
  { name: 'OOP', category: 'Core CS' },
];

export const projects = [
  {
    id: 1,
    title: 'VisualDSA',
    description:
      'Built an interactive DSA learning platform where I designed the algorithm visualization workflows and the step-by-step execution interface — making abstract concepts tangible through code and animation.',
    features: [
      'Designed the interactive practice interface and visualization workflow',
      'Implemented step-by-step algorithm execution with state rendering',
      'Integrated a multi-language code editor (Java, Python, JavaScript)',
      'Supported custom user input for hands-on algorithm exploration',
    ],
    tags: ['React', 'JavaScript', 'Vite', 'Node.js', 'Express.js'],
    githubUrl: 'https://github.com/NINGANNA-45/VisualDSA',
    demoUrl: 'https://visualdsa-six.vercel.app/',
    isPlaceholder: false,
    icon: '🧠',
  },
  {
    id: 2,
    title: 'IPL Analytics',
    description:
      'Built a cricket analytics project where I implemented the data-processing workflows and REST API endpoints — transforming raw IPL match data into structured, queryable insights.',
    features: [
      'Implemented data-processing and cleaning pipelines with Pandas',
      'Built FastAPI REST endpoints to serve analytics results',
      'Engineered statistical summaries of IPL player and team performance',
      'Produced data visualizations to communicate findings effectively',
    ],
    tags: ['Python', 'Pandas', 'FastAPI', 'REST APIs', 'Data Visualization'],
    githubUrl: 'https://github.com/NINGANNA-45/IPL-Analytics',
    demoUrl: 'https://ipl-analytics-pied.vercel.app/',
    isPlaceholder: false,
    icon: '📊',
  },
  {
    id: 3,
    title: 'Restaurant Management',
    description:
      'Built a full-stack restaurant management app where I handled the frontend-backend integration and the database-backed operations — connecting a React UI to an Express.js REST API with an SQLite database.',
    features: [
      'Developed the React frontend and connected it to an Express.js REST API',
      'Designed and integrated SQLite database via Turso for persistent storage',
      'Built REST endpoints for menu, order, and restaurant data management',
      'Configured and deployed the full stack to a live production environment',
    ],
    tags: ['React', 'Node.js', 'Express.js', 'REST APIs', 'SQLite', 'Turso'],
    githubUrl: 'https://github.com/NINGANNA-45/Restaurant-Management',
    demoUrl: 'https://restaurant-management-blush-rho.vercel.app/',
    isPlaceholder: false,
    icon: '🍽️',
  },
];

export const profiles = [
  {
    id: 'leetcode',
    name: 'LeetCode',
    subtitle: 'Practicing. Improving. Repeating.',
    buttonLabel: 'View LeetCode Profile',
    url: 'https://leetcode.com/u/NINGANNA_45/',
    color: '#FFA116',
  },
  {
    id: 'github',
    name: 'GitHub',
    subtitle: 'Projects, experiments, and code.',
    buttonLabel: 'Explore My GitHub',
    url: 'https://github.com/NINGANNA-45',
    color: '#9FFFE0',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    subtitle: "Let's connect professionally.",
    buttonLabel: 'Connect on LinkedIn',
    url: 'https://www.linkedin.com/in/ninganna-50a8b5337/',
    color: '#0A66C2',
  },
];

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Profiles', href: '#profiles' },
  { label: 'Contact', href: '#contact' },
];
