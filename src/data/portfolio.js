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
    "I'm a developer passionate about building practical applications, solving problems through code, and continuously learning. I enjoy exploring data structures and algorithms, developing useful software projects, and turning ideas into working solutions.",
  aboutMe:
    "I'm a developer who enjoys learning by building. I like breaking down complex problems, strengthening my data structures and algorithms skills, and creating projects that solve practical problems. I'm continuously exploring software development and AI/ML while improving my coding and collaboration skills. I'm excited to contribute to real-world projects and grow through an internship opportunity.",
  email: 'shirashyadpundalik@gmail.com',
  isAvailableForInternship: true,
  availabilityLabel: 'Open for Internships',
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
  { name: 'JavaScript', category: 'Language' },
  { name: 'HTML5', category: 'Web' },
  { name: 'CSS3', category: 'Web' },
  { name: 'React', category: 'Framework' },
  { name: 'Node.js', category: 'Runtime' },
  { name: 'SQL', category: 'Database' },
  { name: 'Git', category: 'Tool' },
  { name: 'GitHub', category: 'Tool' },
  { name: 'DSA', category: 'Concept' },
  { name: 'AI/ML', category: 'Concept' },
];

export const projects = [
  {
    id: 1,
    title: 'VisualDSA',
    description:
      'An interactive DSA learning and visualization platform designed to help learners understand algorithms through code execution, visual animations, and hands-on practice.',
    tags: ['React', 'JavaScript', 'Vite', 'Node.js', 'DSA'],
    githubUrl: 'https://github.com/NINGANNA-45',
    demoUrl: 'https://visualdsa-six.vercel.app/',
    isPlaceholder: false,
    icon: '🧠',
  },
  {
    id: 2,
    title: 'IPL Analytics',
    description:
      'A data analytics project focused on exploring IPL cricket data, analyzing team and player performance, and presenting useful insights through data-driven visualizations.',
    tags: ['Python', 'Pandas', 'Data Analysis', 'FastAPI', 'Data Visualization'],
    githubUrl: 'https://github.com/NINGANNA-45/IPL-Analytics',
    demoUrl: 'https://ipl-analytics-pied.vercel.app/',
    isPlaceholder: false,
    icon: '📊',
  },
  {
    id: 3,
    title: 'Restaurant Management',
    description:
      'A restaurant management application built to organize restaurant operations through a web interface and backend services.',
    tags: ['JavaScript', 'Node.js', 'Express.js', 'SQLite', 'React'],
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
