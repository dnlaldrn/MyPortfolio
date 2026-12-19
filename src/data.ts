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

export type Social = { name: string; icon: string; url: string; handle: string; followers: string};
export const socials: Social[] = [
  {
    name: 'LinkedIn',
    icon: '/images/socials/linkedin.svg',
    url: 'https://www.linkedin.com/in/daniel-aldreen-manjares-85749933a/',
    handle: 'Daniel Aldreen Manjares',
    followers: '54', // MOCK,

  },
  {
    name: 'TikTok',
    icon: '/images/socials/tiktok.svg',
    url: 'https://www.tiktok.com/@danielmanjares_on_ig',
    handle: '@danielmanjares_on_ig',
    followers: '189', // MOCK
  },
  {
    name: 'GitHub',
    icon: '/images/socials/github.svg',
    url: 'https://github.com/dnlaldrn',
    handle: '@dnlaldrn',
    followers: '4', // MOCK
  },
  {
    name: 'Facebook',
    icon: '/images/socials/facebook.svg',
    url: 'https://www.facebook.com/danielaldreen.manjaresii', // MOCK: replace with the profile URL.
    handle: 'danielaldreen.manjaresii', // MOCK
    followers: '1.5k', // MOCK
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

// Pinned under the stats row and listed in Projects.
export const startup = {
  name: 'Larp Studios',
  logo: '/images/projects/larp-studios.png',
  description:
    'A desktop app that maps public GitHub repositories, explains individual files and turns a project into a timed team pitch with sources.',
  role: 'Founder and CEO',
  since: '2026',
  url: 'https://larp-studios.vercel.app/',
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
    period: '2024 - Present',
    bullets: [
      'Coursework in data structures, algorithms and web development', // MOCK
      'Built the SDO Alangilan website and GreenQuest',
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

type ProjectPreview = { src: string; alt: string };

export type ProjectDetail = {
  name: string;
  slug: string;
  group: 'personal' | 'hackathon' | 'startup';
  category: string;
  logo: string;
  description: string;
  tag: string;
  url: string;
  audience: string;
  pricing: string;
  stack: string[];
  previews: [ProjectPreview, ...ProjectPreview[]];
};

export const projects: ProjectDetail[] = [
  {
    name: 'SDO Alangilan',
    slug: 'sdo-website',
    group: 'personal',
    category: 'Personal project',
    logo: '/images/projects/sdo.jpg',
    description:
      'The Sustainable Development Office website for Batangas State University’s Alangilan campus. Visitors can explore the 17 UN Sustainable Development Goals on a 3D globe, find campus programs and contact the office.',
    tag: 'Live',
    url: 'https://sdo-alangilan.vercel.app',
    audience: 'Students, faculty and community partners at BatStateU Alangilan.',
    pricing: 'Free',
    stack: ['React', 'Tailwind CSS', 'Three.js', 'Supabase', 'EmailJS', 'Vercel'],
    previews: [
      { src: '/images/projects/sdo-home.webp', alt: 'SDO Alangilan homepage featuring a campus gardening event' },
      { src: '/images/projects/sdo-goals.webp', alt: 'Interactive globe with the 17 UN Sustainable Development Goals' },
      { src: '/images/projects/sdo-programs.webp', alt: 'Featured campus programs for energy, education and waste management' },
    ],
  },
  {
    name: 'GreenQuest',
    slug: 'greenquest',
    group: 'personal',
    category: 'Personal project',
    logo: '/images/projects/greenquest.svg',
    description:
      'Students upload short videos of activities like recycling or planting trees. Verified submissions earn Green Points that students can redeem for rewards.',
    tag: 'Beta',
    url: 'https://greenquest-ph.vercel.app/',
    audience: 'Students taking part in sustainability challenges and faculty tracking their progress.',
    pricing: 'Free',
    stack: ['React', 'Tailwind CSS', 'Three.js', 'Supabase', 'Vercel'],
    previews: [
      { src: '/images/projects/greenquest-home.webp', alt: 'GreenQuest homepage with a video upload button and impact statistics' },
      { src: '/images/projects/greenquest-rewards.webp', alt: 'Steps from uploading a video to redeeming Green Points' },
      { src: '/images/projects/greenquest-leaderboard.webp', alt: 'GreenQuest monthly leaderboard with completed quests and points' },
    ],
  },
  {
    name: 'Shiftly PH',
    slug: 'shiftly',
    group: 'personal',
    category: 'Personal project',
    logo: '/images/projects/shiftly.svg',
    description:
      'Hourly workers log shifts and see their estimated gross pay for each half of the month. Shiftly accounts for overtime, night differentials and Philippine holidays.',
    tag: 'Live',
    url: 'https://shiftly-ph.vercel.app/',
    audience: 'Hourly employees in the Philippines who want to check their pay before payday.',
    pricing: 'Free',
    stack: ['React', 'TypeScript', 'Three.js', 'Supabase', 'Vercel'],
    previews: [
      { src: '/images/projects/shiftly-home.webp', alt: 'Shiftly PH landing page with an overview of shift logging and pay estimates' },
    ],
  },
  {
    name: startup.name,
    slug: 'larp-studios',
    group: 'startup',
    category: 'Startup',
    logo: startup.logo,
    description: startup.description,
    tag: 'Live',
    url: startup.url,
    audience: 'Developers exploring unfamiliar code and teams preparing a project pitch.',
    pricing: '₱199 one-time payment for Basic, or ₱99 for early supporters. AI usage is separate.',
    stack: ['Electron', 'React', 'TypeScript', 'Node.js', 'Supabase', 'Vercel'],
    previews: [
      { src: '/images/projects/larp-home.webp', alt: 'Larp Studios homepage introducing its desktop tools for Windows and macOS' },
      { src: '/images/projects/larp-learn.webp', alt: 'LarpNLearn repository map with a file tree and source references' },
      { src: '/images/projects/larp-pitch.webp', alt: 'LarpNPitch team script with speaker timings and supporting sources' },
    ],
  },
  {
    name: 'ClipPass',
    slug: 'clippass',
    group: 'hackathon',
    category: 'Hackathon entry',
    logo: '/images/projects/clippass.svg',
    description:
      'An AI agent picks music, footage and sound effects for a reel from a script and budget. The demo pays each artist per use on Stellar Testnet and links each license to its transaction.',
    tag: 'Finalist',
    url: 'https://clippass.vercel.app/',
    audience: 'Short-form video creators who want to license media for individual reels.',
    pricing: 'Testnet demo with a 1 XLM project fee plus per-asset licenses. No real funds are spent.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Stellar', 'Vercel'],
    previews: [
      { src: '/images/projects/clippass-home.webp', alt: 'ClipPass reel composer with script, mood and budget controls' },
      { src: '/images/projects/clippass-audio.webp', alt: 'Midnight Market audio waveform with sound effects and footage tracks' },
      { src: '/images/projects/clippass-sample.webp', alt: 'Sample reel showing three artists and their Stellar Testnet license receipts' },
    ],
  },
];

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
  Backend: ['Node.js', 'Supabase', 'MySQL', 'Render', 'Cloudflare R2'],
  Tools: ['Git', 'GitHub', 'Prettier', 'Vercel', 'Figma'],
  'AI tools': ['Claude Code', 'Codex', 'Antigravity', 'Claude Design'],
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
