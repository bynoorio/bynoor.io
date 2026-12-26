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
  { label: 'Formats', value: 'University and student talks, workshops, training, keynotes, panels, podcasts' },
  { label: 'Regions', value: 'Jordan, GCC (UAE, KSA, Qatar), MENA, Europe, Virtual worldwide' },
];

// Only what Noor has taught, built or led. AI is one subject among several.
export const studentTopics = [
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
  {
    title: 'Learning to Program, From Zero to Real Projects',
    summary:
      'How to start with Python, C++ or Java, how to practise, and how to go from following lessons to building something of your own. Based on teaching programming in Arabic since 2013.',
  },
  {
    title: 'The Basics University Often Skips',
    summary:
      'Git, GitHub and pull requests, APIs, and SQL inside a real app: the everyday tools of a software team, explained for students who have never used them at work.',
  },
  {
    title: 'Communication, Teamwork & Student Leadership',
    summary:
      'The skills people call soft and interviewers test first: explaining your thinking, working in a team, taking feedback, and what two years in the University of Jordan Student Union taught me about organizing people and events.',
  },
  {
    title: 'Side Projects That Actually Launch',
    summary:
      'From a rough idea to a live website: choosing something small, finishing it, and showing it to people. With examples from my own projects, such as Aura and Nebula.',
  },
  {
    title: 'Teaching Online & Sharing What You Know',
    summary:
      'What I learned from growing Code with Noor, an Arabic programming channel with 18.7K subscribers: planning lessons, explaining hard ideas simply, and keeping going.',
  },
  {
    title: 'AI-Augmented Software Engineering for CS Students',
    summary:
      'What actually separates strong junior engineering offers in Jordan and globally when writing syntax is free: fundamentals, problem solving, clean habits, and knowing how to verify AI output. Includes the modern AI stack in plain words: LLMs, Model Context Protocol (MCP), reusable skills, agents, and autonomous workflows on a real software bug fix.',
  },
];

export const workshops = [
  {
    title: 'Programming for Beginners',
    summary: 'Python, C++ or Java, from the first line of code to a small working project. In Arabic or English.',
    audience: 'Students, schools, and career changers',
  },
  {
    title: 'Git, GitHub & Working in a Team',
    summary: 'Branches, pull requests, code reviews, and fixing what goes wrong, practised together on a shared project.',
    audience: 'Student clubs, bootcamps, and graduation project teams',
  },
  {
    title: 'Interview Practice: Coding, CV & Mock Interviews',
    summary: 'Solve problems out loud, review real CVs, and try a mock interview with someone who has interviewed engineers at Amazon.',
    audience: 'Graduates and job seekers',
  },
  {
    title: 'Backend Development with Java, Kotlin & Spring Boot',
    summary: 'Build and test a real service, design its API, and learn the modern Java features worth using.',
    audience: 'Junior developers and engineering teams',
  },
  {
    title: 'Practical AI for Everyday Work',
    summary: 'Use AI tools to learn, plan, write, and code, and check what they give you. Needs no programming for the basic version.',
    audience: 'Teams, students, and non-technical staff',
  },
  {
    title: 'AI-Assisted Development on Your Own Codebase',
    summary: 'GitHub Copilot, Claude, Codex, and Cursor on your team’s real repositories, with the reviews and tests that keep quality up.',
    audience: 'Software teams and companies',
  },
];

export const teamTopics = [
  {
    title: 'Platform Engineering & High-Scale Self-Service SDKs',
    summary:
      'Turning centralized engineering bottlenecks into self-service platforms supporting millions of daily requests, surviving org changes with zero incidents, and measuring what matters.',
  },
  {
    title: 'Engineering Leadership, Mentoring & Hiring',
    summary:
      'Growing engineers until they own their work, useful code reviews, fair technical interviews, and keeping a team steady through reorganizations.',
  },
  {
    title: 'API Design: REST, GraphQL, gRPC & OpenAPI',
    summary:
      'How to choose between them, design for the people who call your API, and change it later without breaking anyone.',
  },
  {
    title: 'Modern Java & Kotlin in Production',
    summary:
      'What changed since Java 8, where Kotlin helps, and how to move large Spring Boot services to new versions safely.',
  },
  {
    title: 'Enterprise AI Adoption & Hands-On Codebase Workshops',
    summary:
      'Practical workshops run on your team\'s real repositories using GitHub Copilot, Claude, Codex, and Cursor. Grounded in training hundreds of engineers as Expedia Group\'s first AI Champion.',
  },
  {
    title: 'Building Production AI Developer Platforms & MCP Servers',
    summary:
      'Architectural lessons from The Wizard: moving from a chat box to one team plugin with skills, built-in MCP tools and hooks, and checking every change with a real build.',
  },
  {
    title: 'Applied Full-Stack & Edge AI Pipelines',
    summary:
      'End-to-end patterns for combining edge proxies, multi-stage LLM extraction, calibrated verification, and fast static publishing (from Aura and Nebula).',
  },
];

/** Where a talk is on /speaking/, from the address of its slides */
export const talkId = (url) => new URL(url).pathname.replaceAll('/', '');

// `covers` comes from the slides themselves. `photos` are in
// src/assets/talks, the large one first
export const publishedTalks = [
  {
    title: 'Are You Learning the Wrong Things?',
    url: 'https://present.bynoor.io/learn-right/',
    datePublished: '2026-12',
    dateLabel: 'Dec 2026',
    audience: 'Students',
    place: 'IEEE SIGHT, Applied Science University (ASU), Amman',
    photoCaption: 'Mohammad Noor speaking at IEEE SIGHT, Applied Science University (ASU), Amman, December 2026',
    photos: [
      {
        file: 'mohammad-noor-learn-right-talk-asu-amman-2026.jpg',
        alt: 'Mohammad Noor Abu Khlaif beside a slide that crosses out “Finish the full course first. Then start a real project.” as wrong.',
      },
      {
        file: 'mohammad-noor-junior-engineer-skills-asu-amman-2026.jpg',
        alt: 'Mohammad Noor explaining a slide about the skills that got junior engineers hired in 2023.',
      },
      {
        file: 'mohammad-noor-talking-with-students-asu-amman-2026.jpg',
        alt: 'Mohammad Noor leaning on the lectern and talking with a student in the front row.',
      },
    ],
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
    photoCaption: 'Mohammad Noor speaking at IEEE SoftVerse, University of Jordan, Amman, November 2026',
    photos: [
      {
        file: 'mohammad-noor-ai-software-engineer-talk-university-of-jordan-2026.jpg',
        alt: 'Mohammad Noor Abu Khlaif on stage with a microphone, in front of a slide that says “Frameworks get old.”',
      },
      {
        file: 'mohammad-noor-ai-writes-code-university-of-jordan-2026.jpg',
        alt: 'Mohammad Noor holding out a hand to the audience, in front of a slide that says “Writing syntax got you hired. AI writes it for free.”',
      },
      {
        file: 'mohammad-noor-opening-ai-talk-university-of-jordan-2026.jpg',
        alt: 'Mohammad Noor beside the lectern, looking up at the opening slide, “Hi, I’m Noor. Software engineer at Expedia Group.”',
      },
    ],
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

// The strongest parts of a message Samira sent after the talk, … marking what is
// left out. Every word is hers: [[light up]] a phrase, never change the text
export const audienceQuote = {
  name: 'Samira Sweidan',
  profile: 'https://www.linkedin.com/in/samira-sweidan-003223391/',
  role: 'Computer science student',
  context: 'In the audience at Applied Science University (ASU), December\u00a02026',
  talk: publishedTalks.find(({ url }) => url.endsWith('/learn-right/')),
  paragraphs: [
    'I was at your session at ASU today and honestly, it was so good that [[I stayed till the end]] even though it made me 15 minutes late to my 2:00 lecture—[[totally worth it.]]',
    '… It felt like we barely scratched the surface in just an hour, so if you’re ever down to come back for a deeper dive into any topic you’re into, [[we’d love to have you]]. Speaking as one of the attendees, I know a lot of my peers there would say the same',
  ],
};

export const speakerFaqs = [
  {
    question: 'Do you speak at university and student events in Jordan?',
    answer:
      'Yes. Based in Amman, Jordan and a University of Jordan Computer Engineering alumnus, Mohammad Noor regularly speaks at university events, IEEE student branches, developer clubs, hackathons, and bootcamps across Jordan. He recently delivered "The AI-Augmented Software Engineer: Beyond Code Generation" at the University of Jordan in Amman, and has been teaching students programming since 2013. His newest student talk is "Are You Learning the Wrong Things?", for IEEE SIGHT at Applied Science University (ASU) in Amman.',
  },
  {
    question: 'What is your newest talk, "Are You Learning the Wrong Things?", about?',
    answer:
      'It is a talk for students on how to use AI like an engineer. It covers what a junior engineer needs in 2026, three basics university often skips (Git and pull requests, APIs, and one language with SQL), and the AI stack in plain words: LLMs, Model Context Protocol (MCP), skills, agents, and autonomous agents. The room votes on ten habits, wrong thing or right thing, and sees how to plan, build, and check a project with AI. The slides are at https://present.bynoor.io/learn-right/.',
  },
  {
    question: 'What topics can you present or run workshops on?',
    answer:
      'Programming for beginners (Python, C++, Java), problem solving, Git and teamwork, the tech job market, CVs and technical interviews, choosing a career path, communication and student leadership, side projects, and teaching online. For engineering teams: platform engineering and high-scale SDKs, API design, modern Java and Kotlin, engineering leadership and hiring, and AI, from AI-augmented software engineering to Model Context Protocol (MCP) servers, autonomous agents, and hands-on workshops with GitHub Copilot, Claude, Codex, and Cursor. If your event needs something close to these, ask.',
  },
  {
    question: 'Do you present in Arabic, English, or both?',
    answer:
      'Both. Mohammad Noor is a native Arabic speaker with professional working fluency in English. He teaches 18.7K+ learners in Arabic on YouTube (Code with Noor) and tailors university talks, keynotes, and team workshops to Arabic, English, or bilingual audiences.',
  },
  {
    question: 'I am looking for a programming trainer or workshop instructor in Amman. Can you help?',
    answer:
      'Yes. Mohammad Noor has taught programming since 2013, online and in person, in Arabic and English. He is available for hands-on workshops at student clubs, universities, schools, bootcamps, and companies in Amman and across Jordan, on programming basics, Git, backend development, interview practice, and practical AI. Tell him who will attend and what they should be able to do afterwards, and the workshop is planned around that.',
  },
  {
    question: 'How do I invite Mohammad Noor to an event in Jordan, and what should I send?',
    answer:
      'Send the date, the place, who will attend, the language you prefer, and the topic if you have one, to hi@bynoor.io, or book a free 30-minute call at https://cal.com/mohammad-noor. If you are not sure about the topic, the call is a good place to choose it.',
  },
  {
    question: 'How is his name written?',
    answer:
      'Mohammad Noor Abu Khlaif, also spelled Mohammad Noor AbuKhleif or Abu Khleif, and محمد نور أبو خليف in Arabic. He is also known as Noor, as bynoor.io, and as Code with Noor on YouTube.',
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
  "Mohammad Noor Abu Khlaif is an SDE III and Expedia Group's first AI Champion, formerly at Amazon. Based in Amman, he builds AI-powered engineering platforms, teaches 18.7K+ learners on Code with Noor, and speaks on programming, software careers, engineering, and practical AI.";

export const arabicTopics = [
  'تعلّم البرمجة من الصفر: بايثون وسي++ وجافا',
  'سوق العمل التقني والسيرة الذاتية والمقابلات',
  'اختيار المسار المهني قبل التخرج',
  'حل المشكلات وهياكل البيانات والخوارزميات',
  'Git وGitHub والعمل ضمن فريق',
  'التواصل والقيادة الطلابية',
  'تحويل الفكرة إلى مشروع حقيقي',
  'الذكاء الاصطناعي في الدراسة والعمل',
];

export const arabicFaqs = [
  {
    question: 'هل يقدّم محمد نور محاضرات وورشات للطلاب في الأردن؟',
    answer:
      'نعم. يقدّم محاضرات وورشات عملية للجامعات والأندية الطلابية وفروع IEEE والمدارس في عمّان وجميع محافظات الأردن، بالعربية أو الإنجليزية، حضوريًا أو عن بُعد.',
  },
  {
    question: 'أبحث عن مدرب برمجة أو متحدث لفعالية في عمّان، كيف أتواصل معه؟',
    answer:
      'أرسل موعد الفعالية ومكانها وعدد الحضور والموضوع المقترح إلى hi@bynoor.io، أو احجز مكالمة مجانية مدتها 30 دقيقة عبر https://cal.com/mohammad-noor.',
  },
];
