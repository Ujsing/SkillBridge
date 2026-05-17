// ─── USER ────────────────────────────────────────────────────
export const mockUser = {
  name: 'Ujala Singh',
  initials: 'US',
  phone: '98765 43210',
  city: 'Noida',
  degree: 'B.Sc. Computer Science',
  targetRole: 'Frontend Developer',
  level: 7,
  xp: 3420,
  streak: 12,
  plan: 'Free',
  language: 'English',
  rank: 142,
};

// ─── COURSES ─────────────────────────────────────────────────
export const courses = [
  { id: 'react-js',    title: 'React.js Fundamentals',    icon: 'ti-brand-javascript', iconColor: '#FFB347', iconBg: '#FFF5E0', lessons: 12, duration: '4h 30m', level: 'Beginner',     levelVariant: 'amber',  rating: 4.8, enrolled: true,  progress: 36, free: true  },
  { id: 'python-ds',  title: 'Python for Data Science',   icon: 'ti-brand-python',     iconColor: '#9B8FFF', iconBg: '#F2F0FF', lessons: 18, duration: '6h 15m', level: 'Intermediate', levelVariant: 'purple', rating: 4.9, enrolled: true,  progress: 45, free: true  },
  { id: 'uiux',       title: 'UI/UX Design Basics',       icon: 'ti-palette',           iconColor: '#FF6FA3', iconBg: '#FFF0F6', lessons: 10, duration: '5h 00m', level: 'Beginner',     levelVariant: 'pink',   rating: 4.7, enrolled: false, progress: 0,  free: true  },
  { id: 'sql',        title: 'SQL & Database Design',     icon: 'ti-database',          iconColor: '#00C9A7', iconBg: '#E3FBF7', lessons: 8,  duration: '3h 00m', level: 'Beginner',     levelVariant: 'mint',   rating: 4.6, enrolled: false, progress: 0,  free: true  },
  { id: 'nodejs',     title: 'Node.js Backend Dev',       icon: 'ti-brand-nodejs',      iconColor: '#E84040', iconBg: '#FFF5F5', lessons: 15, duration: '7h 20m', level: 'Intermediate', levelVariant: 'amber',  rating: 4.8, enrolled: false, progress: 0,  free: false },
  { id: 'figma',      title: 'Figma Prototyping',         icon: 'ti-brand-figma',       iconColor: '#0B74B8', iconBg: '#E8F4FF', lessons: 9,  duration: '4h 10m', level: 'Intermediate', levelVariant: 'purple', rating: 4.9, enrolled: false, progress: 0,  free: true  },
  { id: 'typescript', title: 'TypeScript Mastery',        icon: 'ti-brand-typescript',  iconColor: '#3178C6', iconBg: '#E8F0FF', lessons: 14, duration: '5h 45m', level: 'Intermediate', levelVariant: 'purple', rating: 4.8, enrolled: false, progress: 0,  free: true  },
  { id: 'docker',     title: 'Docker & DevOps',           icon: 'ti-brand-docker',      iconColor: '#0DB7ED', iconBg: '#E0F6FF', lessons: 11, duration: '4h 00m', level: 'Intermediate', levelVariant: 'mint',   rating: 4.7, enrolled: false, progress: 0,  free: false },
  { id: 'graphql',    title: 'GraphQL APIs',              icon: 'ti-api',               iconColor: '#E535AB', iconBg: '#FFE8F7', lessons: 8,  duration: '3h 30m', level: 'Advanced',     levelVariant: 'pink',   rating: 4.6, enrolled: false, progress: 0,  free: true  },
];

// ─── LESSONS (React.js) ──────────────────────────────────────
export const reactLessons = [
  { id: 1,  title: 'Introduction to React',       duration: '18 min', completed: true  },
  { id: 2,  title: 'JSX & Components',            duration: '22 min', completed: true  },
  { id: 3,  title: 'Props & State',               duration: '30 min', completed: true  },
  { id: 4,  title: 'Event Handling',              duration: '25 min', completed: true  },
  { id: 5,  title: 'useEffect Hook',              duration: '28 min', completed: false, active: true },
  { id: 6,  title: 'useState Deep Dive',          duration: '32 min', completed: false },
  { id: 7,  title: 'Context API',                 duration: '35 min', completed: false },
  { id: 8,  title: 'React Router',                duration: '40 min', completed: false },
  { id: 9,  title: 'Custom Hooks',                duration: '30 min', completed: false },
  { id: 10, title: 'Performance Optimization',    duration: '38 min', completed: false },
  { id: 11, title: 'Testing with Jest',           duration: '35 min', completed: false },
  { id: 12, title: 'Deploying React Apps',        duration: '20 min', completed: false },
];

// ─── GAP ANALYSIS ────────────────────────────────────────────
export const matchedSkills = [
  { name: 'HTML & CSS',             level: 'Strong', variant: 'mint'   },
  { name: 'JavaScript (ES6+)',      level: 'Strong', variant: 'mint'   },
  { name: 'Git & Version Control',  level: 'Basic',  variant: 'amber'  },
  { name: 'Problem Solving',        level: 'Strong', variant: 'mint'   },
  { name: 'REST API basics',        level: 'Basic',  variant: 'amber'  },
  { name: 'Responsive Design',      level: 'Strong', variant: 'mint'   },
  { name: 'npm / Node basics',      level: 'Basic',  variant: 'amber'  },
  { name: 'Agile / Scrum',          level: 'Basic',  variant: 'amber'  },
];
export const skillsToLearn = [
  { name: 'React.js',    courseId: 'react-js',   lessons: 12, hours: 4, variant: 'pink'   },
  { name: 'TypeScript',  courseId: 'typescript', lessons: 14, hours: 5, variant: 'purple' },
  { name: 'Testing / Jest', courseId: null,      lessons: 6,  hours: 2, variant: 'amber'  },
  { name: 'Next.js / SSR', courseId: null,       lessons: 10, hours: 4, variant: 'mint'   },
];
export const radarSkills = [
  { skill: 'HTML/CSS',    you: 90, target: 95 },
  { skill: 'JavaScript',  you: 78, target: 90 },
  { skill: 'React',       you: 20, target: 90 },
  { skill: 'TypeScript',  you: 15, target: 75 },
  { skill: 'Testing',     you: 10, target: 70 },
  { skill: 'DevOps',      you: 25, target: 60 },
  { skill: 'SQL',         you: 45, target: 65 },
  { skill: 'UI/UX',       you: 55, target: 70 },
];

// ─── JOBS ────────────────────────────────────────────────────
export const jobs = [
  { id: 1, title: 'Frontend Developer',         company: 'Swiggy',   location: 'Bengaluru',     type: 'Full-time',   salary: '₹8–14 LPA',   match: 92, matchVariant: 'mint',   tags: ['React.js','JavaScript','TypeScript','CSS'], posted: '2 days ago', logo: 'S', logoColor: '#FC8019', logoBg: '#FFF1E5', saved: false },
  { id: 2, title: 'UI/UX + Frontend Engineer',  company: 'Razorpay', location: 'Remote',        type: 'Full-time',   salary: '₹10–18 LPA',  match: 85, matchVariant: 'mint',   tags: ['Figma','React.js','CSS'], posted: '3 days ago', logo: 'R', logoColor: '#3395FF', logoBg: '#E8F1FF', saved: true  },
  { id: 3, title: 'React Developer Intern',     company: 'Zepto',    location: 'Mumbai',        type: 'Internship',  salary: '₹25–40k/mo',  match: 78, matchVariant: 'amber',  tags: ['React.js','JavaScript','HTML/CSS'], posted: '1 day ago',  logo: 'Z', logoColor: '#7C3AED', logoBg: '#F3E8FF', saved: false },
  { id: 4, title: 'Junior Frontend Engineer',   company: 'CRED',     location: 'Bengaluru',     type: 'Full-time',   salary: '₹6–10 LPA',   match: 71, matchVariant: 'amber',  tags: ['JavaScript','HTML/CSS','+2 more'], posted: '1 week ago', logo: 'C', logoColor: '#1A1535', logoBg: '#EDE8FF', saved: false },
  { id: 5, title: 'Frontend Developer',         company: 'Meesho',   location: 'Bengaluru',     type: 'Full-time',   salary: '₹7–12 LPA',   match: 68, matchVariant: 'amber',  tags: ['React.js','Redux','TypeScript'], posted: '5 days ago', logo: 'M', logoColor: '#FF4979', logoBg: '#FFE8EE', saved: false },
  { id: 6, title: 'Web Developer',              company: 'Ola',      location: 'Remote',        type: 'Contract',    salary: '₹5–8 LPA',    match: 62, matchVariant: 'purple', tags: ['JavaScript','Vue.js','CSS'], posted: '2 weeks ago', logo: 'O', logoColor: '#00A8CB', logoBg: '#E0F7FC', saved: false },
];

// ─── CERTIFICATES ────────────────────────────────────────────
export const certificates = [
  { id: 'cert-1', title: 'Python for Data Science',  issuedDate: 'March 15, 2024',   credentialId: 'SB-PDS-2024-0315', grade: 'Distinction', score: 94 },
  { id: 'cert-2', title: 'UI/UX Design Basics',      issuedDate: 'January 22, 2024', credentialId: 'SB-UUX-2024-0122', grade: 'Merit',       score: 81 },
];

// ─── MENTORS ─────────────────────────────────────────────────
export const mentors = [
  { id: 1, name: 'Arjun Mehta',    role: 'Senior Frontend Dev', company: 'Google',     rating: 4.9, reviews: 128, rate: '₹1,200/hr', tags: ['React','TypeScript','Next.js'], initials: 'AM', color: '#9B8FFF', bg: '#F2F0FF', available: true  },
  { id: 2, name: 'Divya Krishnan', role: 'UX Design Lead',      company: 'Flipkart',   rating: 4.8, reviews: 97,  rate: '₹900/hr',   tags: ['Figma','UX Research','Prototyping'], initials: 'DK', color: '#FF6FA3', bg: '#FFF0F6', available: true  },
  { id: 3, name: 'Rohit Verma',    role: 'Full Stack Engineer',  company: 'Razorpay',  rating: 4.7, reviews: 64,  rate: '₹1,500/hr', tags: ['Node.js','React','MongoDB'], initials: 'RV', color: '#00C9A7', bg: '#E3FBF7', available: false },
  { id: 4, name: 'Sneha Patel',    role: 'Data Scientist',       company: 'Microsoft', rating: 4.9, reviews: 156, rate: '₹1,800/hr', tags: ['Python','ML','TensorFlow'], initials: 'SP', color: '#FFB347', bg: '#FFF5E0', available: true  },
];

// ─── NOTIFICATIONS ───────────────────────────────────────────
export const notifications = [
  { id: 1, icon: 'ti-flame',       iconColor: '#FFB347', iconBg: '#FFF5E0', title: 'Streak reminder!',    desc: "Don't break your 12-day streak. Complete a lesson today.", time: '10 min ago', unread: true  },
  { id: 2, icon: 'ti-briefcase',   iconColor: '#9B8FFF', iconBg: '#F2F0FF', title: 'New job match',       desc: 'Frontend Developer at Swiggy — 92% match!', time: '2 hours ago', unread: true  },
  { id: 3, icon: 'ti-certificate', iconColor: '#00C9A7', iconBg: '#E3FBF7', title: 'Certificate ready!',  desc: 'Your Python for Data Science certificate is ready.', time: 'Yesterday', unread: false },
];

// ─── CATEGORIES ──────────────────────────────────────────────
export const categories = ['All','Web Dev','Data Science','UI/UX','Mobile','Marketing','DevOps','AI/ML'];

// ─── QUIZ ────────────────────────────────────────────────────
export const quizQuestions = [
  { id: 1, q: 'Which hook is used for programmatic navigation in React Router v6?', options: ['useRouter','useNavigate','useHistory','useLink'], answer: 1 },
  { id: 2, q: 'What does JSX stand for?', options: ['JavaScript XML','Java Syntax Extension','JSON XML','JavaScript Extension'], answer: 0 },
  { id: 3, q: 'Which method is called after a component mounts in React?', options: ['componentDidUpdate','componentWillMount','useEffect with []','useState'], answer: 2 },
];

// ─── PRICING ─────────────────────────────────────────────────
export const pricingPlans = [
  {
    id: 'free', name: 'Free', price: 0, period: 'forever', color: '#8E84A8', bg: '#FAF8FF',
    features: ['80+ free courses','Gap analyzer','Job matching (basic)','Community access'],
    cta: 'Current Plan',
  },
  {
    id: 'pro', name: 'Pro', price: 499, period: '/month', color: '#FF6FA3', bg: '#FFF0F6', popular: true,
    features: ['All 230+ courses','Priority job matching','1 mentor session/month','Verified certificates','AI career coach'],
    cta: 'Upgrade to Pro',
  },
  {
    id: 'elite', name: 'Elite', price: 999, period: '/month', color: '#9B8FFF', bg: '#F2F0FF',
    features: ['Everything in Pro','Unlimited mentor sessions','Mock interviews','LinkedIn profile review','Placement support'],
    cta: 'Go Elite',
  },
];

// ─── ACHIEVEMENTS ────────────────────────────────────────────
export const achievements = [
  { icon: 'ti-flame',  label: '12-day streak',    color: '#FFB347', bg: '#FFF5E0' },
  { icon: 'ti-award',  label: 'First Certificate', color: '#FF6FA3', bg: '#FFF0F6' },
  { icon: 'ti-rocket', label: 'Fast Learner',      color: '#9B8FFF', bg: '#F2F0FF' },
  { icon: 'ti-star',   label: 'Top 10%',           color: '#00C9A7', bg: '#E3FBF7' },
];