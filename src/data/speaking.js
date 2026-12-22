export const SPEAKER_URL = 'https://bynoor.io/speaking/';
export const CAL_BASE = 'https://cal.com/mohammad-noor';
export const EMAIL = 'hi@bynoor.io';
export const RESUME_HREF = '/mohammad-noor-abu-khlaif-software-engineer-resume.pdf';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/mohnoor94';
export const INSTAGRAM_URL = 'https://www.instagram.com/bynoor.io';
export const PRESENT_URL = 'https://present.bynoor.io';

export const organizerChannels = [
  {
    id: 'email',
    label: 'Email',
    handle: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
    arrow: '↗',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/mohnoor94',
    href: LINKEDIN_URL,
    external: true,
    arrow: '↗',
  },
  {
    id: 'instagram',
    label: 'Professional Instagram',
    handle: '@bynoor.io',
    href: INSTAGRAM_URL,
    external: true,
    arrow: '↗',
  },
  {
    id: 'talks',
    label: 'Slide decks',
    handle: 'present.bynoor.io',
    href: PRESENT_URL,
    external: true,
    arrow: '↗',
  },
];

export const quickFacts = [
  { label: 'Based in', value: 'Amman, Jordan' },
  { label: 'Languages', value: 'English & Arabic (native)' },
  { label: 'Formats', value: 'University talks, keynotes, corporate AI workshops, panels, podcasts' },
  { label: 'Regions', value: 'Jordan, GCC (UAE, KSA, Qatar), MENA, Europe, Virtual worldwide' },
];

export const studentTopics = [
  {
    title: 'AI-Augmented Software Engineering for CS Students',
    summary:
      'What actually separates strong junior engineering offers in Jordan and globally when writing syntax is free: fundamentals, problem solving, clean habits, and knowing how to verify AI output.',
  },
  {
    title: 'The Modern AI Stack in Plain Words: LLMs, MCP, Skills & Agents',
    summary:
      'A jargon-free walkthrough of how LLMs, Model Context Protocol (MCP), reusable skills, agents, and autonomous workflows fit together on a real software bug fix.',
  },
  {
    title: 'Cracking the Tech Job Market & Technical Interviews',
    summary:
      'A step-by-step university roadmap from LinkedIn profiles, CVs, and internships to data structures, system fundamentals, and communicating out loud in Amazon and Expedia style loops.',
  },
  {
    title: 'Choosing Your Engineering Path Before Graduation',
    summary:
      'Frontend, backend, platform engineering, and AI tooling compared honestly: how to build real projects that matter in Amman, regional startups, and multinational teams.',
  },
];

export const teamTopics = [
  {
    title: 'Building Production AI Developer Platforms & MCP Servers',
    summary:
      'Architectural lessons from The Wizard: moving from a chat box to a unified team plugin with server-routed skills, built-in MCP tools, fail-open hooks, and deterministic build validation.',
  },
  {
    title: 'Enterprise AI Adoption & Hands-On Codebase Workshops',
    summary:
      'Practical workshops run on your team\'s real repositories using GitHub Copilot, Claude, Codex, and Cursor. Grounded in training hundreds of engineers as Expedia Group\'s first AI Champion.',
  },
  {
    title: 'Platform Engineering & High-Scale Self-Service SDKs',
    summary:
      'Turning centralized engineering bottlenecks into self-service platforms supporting millions of daily requests, surviving org changes with zero incidents, and measuring what matters.',
  },
  {
    title: 'Applied Full-Stack & Edge AI Pipelines',
    summary:
      'End-to-end patterns for combining edge proxies, multi-stage LLM extraction, calibrated verification, and fast static publishing (from Aura and Nebula).',
  },
];

export const publishedTalks = [
  {
    title: 'Are You Learning the Wrong Things?',
    url: 'https://present.bynoor.io/learn-right/',
    datePublished: '2026-12',
    dateLabel: 'Dec 2026',
    audience: 'IEEE SIGHT, ASU, Amman · Students',
    summary: 'Use AI like an engineer. Build skills and solutions that actually matter.',
    about: ['AI-Augmented Software Engineering', 'Learning to Code with AI', 'Software Engineering Careers'],
  },
  {
    title: 'The AI-Augmented Software Engineer: Beyond Code Generation',
    url: 'https://present.bynoor.io/ai-swe-2026/',
    datePublished: '2026-11-21',
    dateLabel: 'Nov 2026',
    audience: 'University of Jordan, Amman · Students & Engineers',
    summary:
      'How to stay valuable when writing code becomes free. Covers the shifted 2026 junior engineering bar, the AI stack in plain words (LLMs, MCP, Skills, Agents), engineering judgment, and The Wizard.',
    about: [
      'AI-Augmented Software Engineering',
      'Model Context Protocol (MCP)',
      'Autonomous AI Agents',
      'Agent Skills',
      'AI Developer Platforms',
      'Software Engineering Fundamentals',
    ],
  },
  {
    title: 'Cracking the Tech Job Market',
    url: 'https://present.bynoor.io/market/',
    datePublished: '2024-05-30',
    dateLabel: 'May 2024',
    audience: 'CS Students & Early-Career Developers',
    summary:
      'Frontend, backend, and the core fundamentals that get engineers hired across local software houses, regional startups, and multinational companies.',
    about: [
      'Tech Job Market',
      'Frontend Engineering',
      'Backend Engineering',
      'Software Engineering Careers',
      'Soft Skills',
    ],
  },
  {
    title: 'Cracking the Tech Job Interview',
    url: 'https://present.bynoor.io/interview/',
    datePublished: '2024-05-30',
    dateLabel: 'May 2024',
    audience: 'University Students & Candidates',
    summary:
      'A practical preparation roadmap from early university through graduation and offer day covering LinkedIn, CVs, internships, data structures, algorithms, and communication.',
    about: [
      'Technical Interview Preparation',
      'Data Structures and Algorithms',
      'Coding Interviews',
      'Internships',
      'Career Strategy',
    ],
  },
  {
    title: 'The New Java',
    url: 'https://present.bynoor.io/java/',
    datePublished: '2021-04-17',
    dateLabel: 'Apr 2021',
    audience: 'Backend & JVM Engineers',
    summary:
      'Modern Java features from Java 9 through 13 with live code examples: JShell, JPMS modules, local variable type inference, container awareness, and updated String and File APIs.',
    about: [
      'Modern Java',
      'Java 9 to 13',
      'JShell',
      'Java Platform Module System (JPMS)',
      'JVM',
    ],
  },
];

export const speakerFaqs = [
  {
    question: 'Do you speak at university and student events in Jordan on AI and software engineering?',
    answer:
      'Yes. Based in Amman, Jordan and a University of Jordan Computer Engineering alumnus, Mohammad Noor regularly speaks at university events, IEEE student branches, developer clubs, hackathons, and bootcamps across Jordan. He recently delivered "The AI-Augmented Software Engineer: Beyond Code Generation" at the University of Jordan in Amman, and has been teaching students programming since 2013.',
  },
  {
    question: 'What AI and software engineering topics can you present or run workshops on?',
    answer:
      'Popular topics include AI-augmented software engineering for students and professionals, Model Context Protocol (MCP) servers and autonomous AI agents, lessons from building The Wizard AI migration platform, hands-on corporate AI workshops (GitHub Copilot, Claude, Codex, Cursor), platform engineering and high-scale SDKs, modern Java and Kotlin, and cracking the tech job market and technical interviews.',
  },
  {
    question: 'Do you present in Arabic, English, or both?',
    answer:
      'Both. Mohammad Noor is a native Arabic speaker with professional working fluency in English. He teaches 18.7K+ learners in Arabic on YouTube (Code with Noor) and tailors university talks, keynotes, and team AI workshops to Arabic, English, or bilingual audiences.',
  },
  {
    question: 'Where are you available to speak in person or online?',
    answer:
      'In person across Amman and all of Jordan, plus UAE (Dubai, Abu Dhabi), Saudi Arabia (Riyadh, Jeddah), Qatar (Doha), the broader GCC and MENA region, Europe, and North America. Available virtually for conferences, student chapters, team workshops, and podcasts worldwide.',
  },
  {
    question: 'How can event organizers contact you or check your LinkedIn, Instagram, and past talks?',
    answer:
      'Book a free 30-minute intro call at https://cal.com/mohammad-noor, email hi@bynoor.io, message on LinkedIn (https://www.linkedin.com/in/mohnoor94), or reach out on professional Instagram @bynoor.io (https://www.instagram.com/bynoor.io). Live slide decks are published at https://present.bynoor.io.',
  },
];

export const shortBio =
  "Mohammad Noor Abu Khlaif is an SDE III and Expedia Group's first AI Champion, formerly at Amazon. Based in Amman, he builds AI-powered engineering platforms, teaches 18.7K+ learners on Code with Noor, and speaks on practical AI and software careers.";
