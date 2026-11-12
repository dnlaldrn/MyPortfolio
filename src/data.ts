// All page content. Values marked // MOCK are placeholders to replace before deploying.

export const profile = {
  name: 'Daniel Aldreen Manjares',
  title: 'Frontend Developer',
  location: 'Batangas, Philippines · GMT+8',
  bio: 'I am a Front-End Developer with experience building responsive and user-friendly web applications from front end to back end. I work with modern technologies such as React, Tailwind CSS, Node.js, and Supabase to develop scalable and efficient systems. I enjoy solving problems, optimizing performance, and continuously learning new tools to improve my craft. I am passionate about creating clean, maintainable code and delivering meaningful digital solutions.',
  avatar: '/images/profile.jpg',
  avatarHover: '/images/DR.png',
  resume: '/Resume/Resume.pdf',
  email: 'danielaldreenm@gmail.com',
  gmailCompose:
    'https://mail.google.com/mail/?view=cm&fs=1&to=danielaldreenm@gmail.com&su=Hello&body=Hi',
  startedCoding: 2024,
};

export type Social = { name: string; icon: string; url: string; followers: string };
export const socials: Social[] = [
  {
    name: 'LinkedIn',
    icon: '/images/linkedin.png',
    url: 'https://www.linkedin.com/in/daniel-aldreen-manjares-85749933a/',
    followers: '500+', // MOCK
  },
  {
    name: 'TikTok',
    icon: '/images/tik-tok.png',
    url: 'https://www.tiktok.com/@danielmanjares_on_ig',
    followers: '1.2k', // MOCK
  },
  {
    name: 'GitHub',
    icon: '/images/github.png',
    url: 'https://github.com/dnlaldrn',
    followers: '40', // MOCK
  },
];

export type Promo = { badge: string; title: string; text: string; href?: string; cta?: string };
export const promos: Promo[] = [
  { badge: 'Coming soon', title: 'Stanza', text: 'A dorm listing app for Batangas City.' }, // MOCK
  {
    badge: 'Available',
    title: 'Open for freelance work',
    text: 'Frontend builds with React and Tailwind CSS.',
    href: profile.gmailCompose,
    cta: 'Send email',
  }, // MOCK
];

export type Job = { role: string; org: string; period: string; bullets: string[] };
export const experience: Job[] = [
  {
    role: 'Founder',
    org: 'Stanza',
    period: '2025 - Present',
    bullets: [
      'Leading product and design for a dorm listing app', // MOCK
      'Building the frontend with React and Tailwind CSS', // MOCK
      'Setting up Supabase for listings and sign-in', // MOCK
      'Interviewing students about how they find dorms', // MOCK
    ],
  },
  {
    role: 'BS-Computer Science',
    org: 'Batangas State University - TNEU',
    period: '2024',
    bullets: [
      'Coursework in data structures, algorithms and web development', // MOCK
      'Built SDO-Website and GreenQuest as student projects', // MOCK
      'Active in three student tech organizations', // MOCK
    ],
  },
  {
    role: 'Wrote my first code',
    org: 'At Home',
    period: '2024',
    bullets: [
      'Started with HTML and CSS tutorials', // MOCK
      'Built my first static web page', // MOCK
    ],
  },
];

export const organizations: string[] = [
  'Association of Commited Computer Science Students - ACCESS',
  'Student Coders Innovative Programming Techniques - SCRIPT',
  'ASTRA Developers',
];

export type Project = { name: string; description: string; tag: string; url?: string };
export const clientProjects: Project[] = [
  {
    name: 'Clinic Booking Site',
    description: 'Appointment booking site for a local clinic.',
    tag: 'Healthcare',
  }, // MOCK
  {
    name: 'Resort Landing Page',
    description: 'Landing page and inquiry form for a beach resort.',
    tag: 'Hospitality',
  }, // MOCK
];
export const personalProjects: Project[] = [
  {
    name: 'SDO-Website',
    description:
      'A prototype web-based school platform designed to explore how students can access academic resources, announcements, and essential information in a centralized system.',
    tag: 'Live',
    url: 'https://sdo-alangilan.vercel.app',
  },
  {
    name: 'GreenQuest',
    description:
      'A web platform where users upload videos of eco-friendly actions (planting trees, cleaning beaches, recycling, etc.), an AI validates the action, awards points, and users can redeem those points for real rewards.',
    tag: 'Beta',
    url: 'https://greenquest-ph.vercel.app/',
  },
  {
    name: 'Stanza',
    description: 'An ongoing web-based dorm listing app for Batangas City',
    tag: 'Soon',
  },
];

export const stack: Record<string, string[]> = {
  Frontend: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Angular', 'Tailwind CSS'],
  Backend: ['Node.js', 'Supabase', 'MySQL'],
  Tools: ['Git', 'GitHub', 'Prettier', 'Vercel', 'Figma'],
};

export type Cert = { name: string; image: string };
export const certifications: Cert[] = [
  { name: 'Responsive Web Design', image: '/images/certifications/cert1.png' },
  { name: 'Angular Basics', image: '/images/certifications/cert2.png' },
  { name: 'Introduction to MEAN Stack', image: '/images/certifications/cert3.png' },
];

// TikTok video IDs for Day1..Day16, in order.
const journeyVideoIds = [
  '7589535539137694997', '7590358395559988500', '7591447198395682068', '7592370901765737749',
  '7593020142582254868', '7593684025135500564', '7594390136515775764', '7595317336903617812',
  '7596652923136789781', '7597657753930632469', '7599554907036863764', '7601458545309125909',
  '7603033852596063509', '7603701614658030869', '7604040257725648149', '7604396078091324692',
];
export type JourneyItem = { image: string; url: string };
export const journey: JourneyItem[] = journeyVideoIds.map((id, i) => ({
  image: `/images/Gallery/Day${i + 1}.png`,
  url: `https://www.tiktok.com/@danielmanjares_on_ig/video/${id}`,
}));

export const github = {
  url: 'https://github.com/dnlaldrn',
  contributions: 312, // MOCK
};
