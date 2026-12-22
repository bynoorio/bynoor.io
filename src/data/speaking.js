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
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/mohnoor94',
    href: LINKEDIN_URL,
    external: true,
  },
  {
    id: 'instagram',
    label: 'Professional Instagram',
    handle: '@bynoor.io',
    href: INSTAGRAM_URL,
    external: true,
  },
  {
    id: 'talks',
    label: 'Slide decks',
    handle: 'present.bynoor.io',
    href: PRESENT_URL,
    external: true,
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

// `covers` comes from the slides themselves
export const publishedTalks = [
  {
    title: 'Are You Learning the Wrong Things?',
    url: 'https://present.bynoor.io/learn-right/',
    datePublished: '2026-12',
    dateLabel: 'Dec 2026',
    audience: 'Students',
    place: 'IEEE SIGHT, ASU, Amman',
    summary: 'Use AI like an engineer. Build skills and solutions that actually matter.',
    about: ['AI-Augmented Software Engineering', 'Learning to Code with AI', 'Software Engineering Careers'],
    covers: [
      'What a junior engineer needs in 2026: the same foundation as before, plus using AI on purpose, explaining the result and proving it is right',
      'Three basics university skips: Git and pull requests, APIs, and one language learned deeply with SQL',
      'LLMs, MCP, skills, agents and autonomous agents in plain words, following one bug to one pull request',
      'Why AI multiplies the habits you already have, good or bad',
      'A sign-up site that breaks on day one, then the right way to build it: before, during and after the code',
      'Ten habits the room votes on: wrong thing, or right thing?',
      'AI beyond code: learning faster, brainstorming, mock interviews and checking your own project for security holes',
    ],
  },
  {
    title: 'The AI-Augmented Software Engineer: Beyond Code Generation',
    url: 'https://present.bynoor.io/ai-swe-2026/',
    datePublished: '2026-11-21',
    dateLabel: 'Nov 2026',
    audience: 'Students & Engineers',
    place: 'University of Jordan, Amman',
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
    covers: [
      'How the junior engineering bar moved from 2017 to 2026, and which skills stayed the foundation',
      'Three job basics that AI made essential: Git and GitHub, APIs, and one language with SQL',
      'The AI stack step by step: LLMs, MCP, skills, agents and autonomous agents in one bug fix',
      'How AGENTS.md keeps a team’s rules where AI follows them every time',
      'Why reading code matters more when AI writes ten times as much of it',
      'The story of The Wizard, from a real production platform',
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
    covers: [
      'The basics for every path: Git and GitHub, problem solving, one programming language and SQL',
      'Frontend: HTML, CSS, JavaScript and one framework, such as React, Angular or Vue',
      'Backend: Java, JavaScript, Go, PHP, Python, C# or Ruby, with the framework each is known for',
      'Other paths: mobile, DevOps, QA automation, AI, low code, product and program management',
      'Career tips, from learning the shell to soft skills and changing jobs',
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
    covers: [
      'Right now: LinkedIn, a one-page CV, team projects and internships',
      'Graduation year: choosing a specialization, and how big companies and startups differ',
      'The last few months: a study plan, mock interviews and several real ones',
      'The interview day: ask questions and think out loud',
      'The offer: know your value and learn to negotiate',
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
    covers: [
      'How Java releases changed: a new version every six months, with long-term support versions',
      'JShell, for trying Java line by line',
      'Modules with the Java Platform Module System (JPMS)',
      'Local variable type inference with var, and when not to use it',
      'Container awareness, so the JVM respects Docker limits',
    ],
  },
];

// Four of the ten habits the room votes on in the newest talk, word for word
export const habits = [
  {
    claim: 'Let AI write code for your graduation project.',
    right: true,
    why: 'Using AI is not cheating. Shipping code you cannot explain is.',
  },
  {
    claim: 'Finish the full course first. Then start a real project.',
    right: false,
    why: 'Courses teach syntax. Real problems teach engineering. Do both at once.',
  },
  {
    claim: 'Give the agent access to everything. More context, better code.',
    right: false,
    why: 'More context, yes. More access, no. Give it only what the task needs.',
  },
  {
    claim: 'Your first prompt should not ask for code.',
    right: true,
    why: 'First ask how it can fail. Planning is cheaper than Day-1 firefighting.',
  },
];

export const speakerFaqs = [
  {
    question: 'Do you speak at university and student events in Jordan on AI and software engineering?',
    answer:
      'Yes. Based in Amman, Jordan and a University of Jordan Computer Engineering alumnus, Mohammad Noor regularly speaks at university events, IEEE student branches, developer clubs, hackathons, and bootcamps across Jordan. He recently delivered "The AI-Augmented Software Engineer: Beyond Code Generation" at the University of Jordan in Amman, and has been teaching students programming since 2013. His newest student talk is "Are You Learning the Wrong Things?", for IEEE SIGHT at ASU in Amman.',
  },
  {
    question: 'What is your newest talk, "Are You Learning the Wrong Things?", about?',
    answer:
      'It is a talk for students on how to use AI like an engineer. It covers what a junior engineer needs in 2026, three basics university often skips (Git and pull requests, APIs, and one language with SQL), and the AI stack in plain words: LLMs, Model Context Protocol (MCP), skills, agents, and autonomous agents. The room votes on ten habits, wrong thing or right thing, and sees how to plan, build, and check a project with AI. The slides are at https://present.bynoor.io/learn-right/.',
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
