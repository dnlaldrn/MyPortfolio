// All page content. Values marked // MOCK are placeholders to replace before deploying.

export const profile = {
  name: 'Daniel Aldreen Manjares',
  title: 'Software Developer | Video Editor',
  location: 'Batangas, Philippines · GMT+8',
  bio: 'I am a Software Developer and Video Editor with a passion for technology and creative storytelling. I have experience developing responsive, user-friendly applications using modern technologies. Alongside software development, I specialize in video editing, creating engaging and visually compelling content through creative editing techniques. I enjoy solving problems, exploring new technologies, and continuously improving my technical and creative skills. I am dedicated to delivering innovative digital solutions and high-quality visual content that create meaningful experiences.',
  avatar: '/images/profile.jpg',
  avatarHover: '/images/DR.png',
  resume: '/Resume/Resume.pdf',
  email: 'danielaldreenm@gmail.com',
  gmailCompose:
    'https://mail.google.com/mail/?view=cm&fs=1&to=danielaldreenm@gmail.com&su=Hello&body=Hi',
  startedCoding: 2024,
};

export type Social = { name: string; icon: string; url: string; handle: string; followers: string };
export const socials: Social[] = [
  {
    name: 'LinkedIn',
    icon: '/images/linkedin.png',
    url: 'https://www.linkedin.com/in/daniel-aldreen-manjares-85749933a/',
    handle: 'Daniel Aldreen Manjares',
    followers: '500+', // MOCK
  },
  {
    name: 'TikTok',
    icon: '/images/tik-tok.png',
    url: 'https://www.tiktok.com/@danielmanjares_on_ig',
    handle: '@danielmanjares_on_ig',
    followers: '1.2k', // MOCK
  },
  {
    name: 'GitHub',
    icon: '/images/github.png',
    url: 'https://github.com/dnlaldrn',
    handle: '@dnlaldrn',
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

// Pinned under the stats row. Replace the [bracketed] placeholders before deploying.
export const startup = {
  name: 'LARP Studios',
  logo: '', // Set to a public image path when the studio logo is available.
  description: 'For the developers who want to understand the project structure in a limited time', // TODO
  role: 'Founder and CEO', // TODO
  since: '2026', // TODO
  url: 'https://larp-studios.vercel.app/' // TODO: link to the studio's site; the card is not clickable while this is empty
};

export type Job = { role: string; org: string; url?: string; period: string; bullets: string[] };
export const experience: Job[] = [
  {
    role: 'Founder',
    org: 'Larp Studios',
    period: '2025 - Present',
    bullets: [
      'Building AI tools for code exploration and pitch preparation',
      'Developing LarpNLearn to map repositories and explain source files',
      'Creating LarpNPitch to turn repositories into timed pitches with sources',
      'Integrating AI engines and models that users connect themselves',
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
  'Association of Committed Computer Science Students - ACCESS',
  'Student Coders Innovative Programming Techniques - SCRIPT',
  'ASTRA Developers',
];

export type Project = { name: string; description: string; tag: string; url?: string; mark?: string; logo?: string; slug?: string; stack?: string[] };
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
// Colours for the drawn preview screens on a project's page.
export type Palette = { accent: string; soft: string; ink: string; muted: string; bg: string };

// Each project has a page at /projects/<slug>. group picks its filter on /projects.
export type ProjectDetail = Project & {
  slug: string;
  group: 'personal' | 'hackathon' | 'startup';
  category: string;
  audience: string;
  pricing: 'Free' | 'Paid' | 'N/A';
  stack: string[];
  palette: Palette;
  screens: [string, string, string]; // names of the three preview screens
};

export const projects: ProjectDetail[] = [
  {
    name: 'SDO-Website',
    slug: 'sdo-website',
    group: 'personal',
    category: 'Personal project',
    mark: 'SDO',
    logo: '/images/projects/sdo-placeholder.svg', // Mock logo; replace with final branding.
    description:
      'A school platform prototype that puts resources, announcements and key info in one place.',
    tag: 'Live',
    url: 'https://sdo-alangilan.vercel.app',
    audience: 'Students, teachers and school staff who need resources and announcements in one place.', // MOCK
    pricing: 'Free',
    stack: ['React', 'Tailwind CSS', 'Supabase', 'Vercel'], // MOCK
    palette: { accent: '#2948D6', soft: '#EEF1FD', ink: '#171717', muted: '#e5e5e5', bg: '#ffffff' },
    screens: ['home page', 'resources page', 'announcement page'],
  },
  {
    name: 'GreenQuest',
    slug: 'greenquest',
    group: 'personal',
    category: 'Personal project',
    mark: 'GQ',
    logo: '/images/projects/greenquest-placeholder.svg', // Mock logo.
    description:
      'Upload eco-friendly actions, let AI verify them, earn points and redeem real rewards.',
    tag: 'Beta',
    url: 'https://greenquest-ph.vercel.app/',
    audience: 'People who want to be rewarded for eco-friendly actions like planting trees, cleaning beaches and recycling.', // MOCK
    pricing: 'Free',
    stack: ['React', 'TypeScript', 'Supabase', 'Vercel'], // MOCK
    palette: { accent: '#187943', soft: '#ECFDF3', ink: '#171717', muted: '#e5e5e5', bg: '#ffffff' },
    screens: ['home page', 'actions feed', 'reward page'],
  },
  {
    name: 'Stanza',
    slug: 'stanza',
    group: 'personal',
    category: 'Personal project',
    mark: 'St',
    logo: '/images/projects/stanza-placeholder.svg', // Mock logo.
    description: 'A web-based dorm listing app for Batangas City, in progress.',
    tag: 'Soon',
    audience: 'Students looking for a dorm in Batangas City.', // MOCK
    pricing: 'N/A',
    stack: ['React', 'Tailwind CSS', 'Supabase'], // MOCK
    palette: { accent: '#665347', soft: '#F5F2EE', ink: '#171717', muted: '#e7e2dc', bg: '#ffffff' },
    screens: ['home page', 'dorm listings', 'dorm page'],
  },
  {
    name: startup.name,
    slug: 'larp-studios',
    group: 'startup',
    category: `Startup · ${startup.role} since ${startup.since}`,
    mark: 'LARP',
    description: startup.description,
    tag: 'Founder',
    url: startup.url,
    audience: "Developers who need to understand a project's structure in a limited time.", // MOCK
    pricing: 'Paid',
    stack: ['React', 'TypeScript', 'Node.js', 'Vercel'], // MOCK
    palette: { accent: '#fafafa', soft: '#262626', ink: '#f5f5f5', muted: '#333333', bg: '#111111' },
    screens: ['home page', 'repository list', 'file explanation'],
  },
];
export const personalProjects = projects.filter((p) => p.group === 'personal');

// Logos for names used in a project's stack. Simple Icons (CC0), simpleicons.org.
export const techLogos: Record<string, string> = {
  React: '/images/tech/react.svg',
  TypeScript: '/images/tech/typescript.svg',
  'Tailwind CSS': '/images/tech/tailwindcss.svg',
  'Node.js': '/images/tech/nodedotjs.svg',
  Supabase: '/images/tech/supabase.svg',
  Vercel: '/images/tech/vercel.svg',
};

export type SampleEditVideo = {
  title: string;
  url: string;
  thumbnail?: string;
  description?: string;
};

// Keep local videos in public/Sample Edits so Vite includes them in each build.
export const sampleEditVideos: SampleEditVideo[] = [
  {
    title: 'ClipPass Demo',
    url: 'https://drive.google.com/file/d/1IP77wrLoDkSxCzqnZvuM9caH3budWhlL/view?usp=drive_link',
    thumbnail: '/Sample Edits/clippass-demo.jpg',
  },
  {
    title: 'Ready to Eat, Uncertain to Nourish',
    url: 'https://drive.google.com/file/d/1Up06sXxdrXH4PRIKmw_3JoWB4X7w9HUW/view?usp=sharing',
    thumbnail: '/Sample Edits/ready-to-eat.jpg',
  },
  {
    title: 'LARP Studios Launch Film',
    url: 'https://drive.google.com/file/d/1BodcN3MjHfG0j1NDIpsorWuDIKtiv1D1/view?usp=drive_link',
    thumbnail: '/Sample Edits/larp-studios.jpg',
  },
  {
    title: 'Shiftly PH Update',
    url: 'https://drive.google.com/file/d/1hJTBC8iTCpWo342kTUsSjSZF0gl7vv-X/view?usp=sharing',
    thumbnail: '/Sample Edits/shiftly-ph.jpg',
  },
];

export const stack: Record<string, string[]> = {
  Frontend: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Angular', 'Tailwind CSS'],
  Backend: ['Node.js', 'Supabase', 'MySQL'],
  Tools: ['Git', 'GitHub', 'Prettier', 'Vercel', 'Figma'],
};

// Add one line per achievement. The section shows a placeholder while this is empty.
export const achievements: string[] = [];

// Gallery originals live in public/images/Gallery so they survive production builds.
export type JourneyItem = { image: string; alt: string };
export const journey: JourneyItem[] = [
  {
    image: '/images/Gallery/15df2d8a-7c4b-4065-bc65-f65e05022520.jpg',
    alt: 'Group photo in front of the AppBuildersPH hackathon display',
  },
  {
    image: '/images/Gallery/230e3962-e5fb-47b7-ad75-34332bb75e74.jpg',
    alt: 'Attendee beside the AppBuildersPH hackathon display',
  },
  {
    image: '/images/Gallery/488301ea-1a11-4310-aa46-ced41f18f5cf.jpg',
    alt: 'Group posing together at the AppBuildersPH hackathon',
  },
  {
    image: '/images/Gallery/5892c317-8350-421f-b09d-06f0e785325a.jpg',
    alt: 'Group photo indoors',
  },
  {
    image: '/images/Gallery/e5993daf-4b56-4fa0-97dc-2d91b7278604.jpg',
    alt: 'Close-up of a wristwatch while seated outdoors',
  },
  {
    image: '/images/Gallery/350586cd-ea01-44be-831d-4a9e91daadf1.jpg',
    alt: 'Side-profile mirror selfie with a silver wristwatch',
  },
  {
    image: '/images/Gallery/b67d09c2-903b-4c3f-9fd3-e117ace01ab6.jpg',
    alt: 'Mirror selfie in a black T-shirt in front of a gray door',
  },
];

export const github = {
  username: 'dnlaldrn',
  url: 'https://github.com/dnlaldrn',
  contributions: 312, // MOCK
};
