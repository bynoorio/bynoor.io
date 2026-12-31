export const SPEAKER_URL = 'https://bynoor.io/speaking/';
export const CAL_BASE = 'https://cal.com/mohammad-noor';
export const EMAIL = 'hi@bynoor.io';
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
  { label: 'Formats', value: 'University and student events, tech community meetups, hands-on workshops, team training, keynotes, panels, podcasts' },
  { label: 'Regions', value: 'Jordan, GCC (UAE, KSA, Qatar), MENA, Europe, Virtual worldwide' },
];

// Things Noor can prepare a talk about, each from something he built, taught or
// led. They are offers: a talk he has given belongs in publishedTalks. The same
// ids are in speaking-ar.js.
export const studentTopics = [
  {
    id: 'first-job',
    title: 'Your First Tech Job in the AI Era: How to Prepare From Today',
    summary:
      'AI now does much of what juniors used to be hired for. A plan for what to learn, build and practise so that a company still says yes to you.',
    covers: [
      'What companies ask of a junior engineer now, and the foundation that did not change',
      'What to build, so your CV and LinkedIn show proof and not only courses',
      'Using AI to learn faster, without letting it do the thinking',
      'Internships and technical interviews: explaining your work out loud, and practising with people and with AI',
      'What to do now, in your graduation year, and in the last few months',
    ],
  },
  {
    id: 'find-your-path',
    title: 'Backend, Data, DevOps or AI? How to Find Your Path in Tech',
    summary:
      'There are too many paths and everyone recommends a different one. Compare them, try one cheaply, and choose without fear of choosing wrong.',
    covers: [
      'What the work is really like in backend, frontend, mobile, data, DevOps, QA and AI',
      'The basics every path shares, so an early choice is never wasted',
      'How to try a path with one small project before you commit to it',
      'What is likely to last when the tools change, and how to keep learning',
      'Open questions: bring your own case, and we work through it together',
    ],
  },
  {
    id: 'chatgpt-to-agents',
    title: 'From ChatGPT to AI Agents',
    summary:
      'Start with the chat window everyone knows, and end with an agent that fixes a bug and opens a pull request. LLMs, MCP, skills and agents in plain words, with no AI background needed.',
  },
  {
    id: 'reviewing-ai-code',
    title: 'Would You Merge This? Reviewing Code AI Wrote',
    summary:
      'Code that runs, looks clean, and still has serious bugs. The room hunts for them, then sees how one question before the first line could have caught them.',
  },
  {
    id: 'learning-to-program',
    title: 'Learning to Program, From Zero to Real Projects',
    summary:
      'How to start with Python, C++ or Java, how to practise, and how to go from following lessons to building something of your own. Based on teaching programming in Arabic since 2013.',
  },
  {
    id: 'basics-university-skips',
    title: 'The Basics University Often Skips',
    summary:
      'Git, GitHub and pull requests, APIs, and SQL inside a real app: the everyday tools of a software team, explained for students who have never used them at work.',
  },
  {
    id: 'communication',
    title: 'Communication, Teamwork & Student Leadership',
    summary:
      'The skills people call soft and interviewers test first: explaining your thinking, working in a team, taking feedback, and what two years in the University of Jordan Student Union taught me about organizing people and events.',
  },
  {
    id: 'side-projects',
    title: 'Side Projects That Actually Launch',
    summary:
      'From a rough idea to a live website: choosing something small, finishing it, and showing it to people. With examples from my own projects, such as Aura and Nebula.',
  },
  {
    id: 'teaching-online',
    title: 'Teaching Online & Sharing What You Know',
    summary:
      'What I learned from growing Code with Noor, an Arabic programming channel with 18.7K subscribers: planning lessons, explaining hard ideas simply, and keeping going.',
  },
];

export const workshops = [
  {
    id: 'programming',
    title: 'Programming for Beginners',
    summary: 'Python, C++ or Java, from the first line of code to a small working project. In Arabic or English.',
    audience: 'Students, schools, and career changers',
  },
  {
    id: 'git',
    title: 'Git, GitHub & Working in a Team',
    summary: 'Branches, pull requests, code reviews, and fixing what goes wrong, practised together on a shared project.',
    audience: 'Student clubs, bootcamps, and graduation project teams',
  },
  {
    id: 'interviews',
    title: 'Interview Practice: Coding, CV & Mock Interviews',
    summary: 'Solve problems out loud, review real CVs, and try a mock interview with someone who has interviewed engineers at Amazon.',
    audience: 'Graduates and job seekers',
  },
  {
    id: 'backend',
    title: 'Backend Development with Java, Kotlin & Spring Boot',
    summary: 'Build and test a real service, design its API, and learn the modern Java features worth using.',
    audience: 'Junior developers and engineering teams',
  },
  {
    id: 'practical-ai',
    title: 'Practical AI for Everyday Work',
    summary: 'Use AI tools to learn, plan, write, and code, and check what they give you. Needs no programming for the basic version.',
    audience: 'Teams, students, and non-technical staff',
  },
  {
    id: 'ai-codebase',
    title: 'AI-Assisted Development on Your Own Codebase',
    summary: 'GitHub Copilot, Claude, Codex, and Cursor on your team’s real repositories, with the reviews and tests that keep quality up.',
    audience: 'Software teams and companies',
  },
];

export const teamTopics = [
  {
    id: 'the-wizard',
    title: 'Building an AI Platform Engineers Trust',
    summary:
      'Lessons from creating The Wizard at Expedia Group: skills, MCP tools and hooks, where a person stays in the loop, what can run unattended, and what I deleted along the way.',
  },
  {
    id: 'building-aura',
    title: 'From YouTube Videos to Data: How I Built Aura',
    summary:
      'Aura listens to finance channels, picks out every stock call and scores how strong it is. How it works, from the first idea to a live product at aura.bynoor.io.',
  },
  {
    id: 'ai-adoption',
    title: 'Enterprise AI Adoption & Hands-On Codebase Workshops',
    summary:
      'Practical workshops run on your team\'s real repositories using GitHub Copilot, Claude, Codex, and Cursor. Grounded in training hundreds of engineers as Expedia Group\'s first AI Champion.',
  },
  {
    id: 'platform-engineering',
    title: 'Platform Engineering & High-Scale Self-Service SDKs',
    summary:
      'Turning centralized engineering bottlenecks into self-service platforms supporting millions of daily requests, surviving org changes with zero incidents, and measuring what matters.',
  },
  {
    id: 'leadership',
    title: 'Engineering Leadership, Mentoring & Hiring',
    summary:
      'Growing engineers until they own their work, useful code reviews, fair technical interviews, and keeping a team steady through reorganizations.',
  },
  {
    id: 'api-design',
    title: 'API Design: REST, GraphQL, gRPC & OpenAPI',
    summary:
      'How to choose between them, design for the people who call your API, and change it later without breaking anyone.',
  },
  {
    id: 'modern-java',
    title: 'Modern Java & Kotlin in Production',
    summary:
      'What changed since Java 8, where Kotlin helps, and how to move large Spring Boot services to new versions safely.',
  },
];

/** Where a talk is on /speaking/, from the address of its slides */
export const talkId = (url) => new URL(url).pathname.replaceAll('/', '');

// `covers` comes from the slides themselves. `photos` are in
// src/assets/talks, the large one first. They are from the newest time the talk
// was given, unless `from` has the date of an earlier one in `appearances`
export const publishedTalks = [
  {
    title: 'Build Your First Real Website with AI: From Idea to Live URL',
    url: 'https://present.bynoor.io/first-website/',
    datePublished: '2026-12-29',
    dateLabel: 'Dec 2026',
    audience: 'Students',
    place: 'Al Hussein Technical University (HTU), Amman',
    photoCaption: 'Mohammad Noor Abu Khlaif running a live website workshop at Al Hussein Technical University (HTU), Amman, December 2026',
    photos: [
      {
        file: 'mohammad-noor-first-website-workshop-htu-amman-2026.jpg',
        alt: 'Mohammad Noor Abu Khlaif smiling beside a screen that asks “https:// What will you put here?” with a QR code to present.bynoor.io/first-website.',
      },
      {
        file: 'mohammad-noor-presenting-first-website-htu-amman-2026.jpg',
        alt: 'Mohammad Noor Abu Khlaif at the lectern with his laptop, presenting to students seated with laptops at Al Hussein Technical University (HTU).',
      },
      {
        file: 'mohammad-noor-students-group-htu-amman-2026.jpg',
        alt: 'Mohammad Noor Abu Khlaif taking a group selfie with students and their lecturer after the live workshop at Al Hussein Technical University (HTU).',
      },
    ],
    summary: 'Build a real website with AI, live: plan it, build it, design it, save the data, and put it online with GitHub Pages.',
    about: [
      'AI-Assisted Web Development',
      'Git and GitHub',
      'HTML, CSS, and JavaScript',
      'Agent Skills',
      'Connectors and MCP',
      'Supabase',
      'GitHub Pages',
    ],
    covers: [
      'You decide, AI types, you check: how to build with AI without gambling',
      'Git and GitHub from the first empty folder, with one commit for each step',
      'A short written plan before any code, so AI builds what you asked for',
      'Three files, three jobs: where to look when the page breaks',
      'Switching AI tools in the middle, because SPEC.md and AGENTS.md carry the project',
      'A skill for the design, and a connector for the database',
      'Saving data in Supabase, so everyone sees the same page',
      'Going live on GitHub Pages, on every phone in the room',
    ],
  },
  {
    title: 'Are You Learning the Wrong Things?',
    url: 'https://present.bynoor.io/learn-right/',
    datePublished: '2026-12-19',
    dateLabel: 'Dec 2026',
    audience: 'Students',
    place: 'IEEE SIGHT at Applied Science University (ASU), Amman',
    photoCaption: 'Mohammad Noor Abu Khlaif speaking at IEEE SIGHT, Applied Science University (ASU), Amman, December 2026',
    photos: [
      {
        file: 'mohammad-noor-learn-right-talk-asu-amman-2026.jpg',
        alt: 'Mohammad Noor Abu Khlaif beside a slide that crosses out “Finish the full course first. Then start a real project.” as wrong.',
      },
      {
        file: 'mohammad-noor-junior-engineer-skills-asu-amman-2026.jpg',
        alt: 'Mohammad Noor Abu Khlaif explaining a slide about the skills that got junior engineers hired in 2023.',
      },
      {
        file: 'mohammad-noor-talking-with-students-asu-amman-2026.jpg',
        alt: 'Mohammad Noor Abu Khlaif leaning on the lectern and talking with a student in the front row.',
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
    place: 'IEEE SoftVerse, University of Jordan, Amman',
    photoCaption: 'Mohammad Noor Abu Khlaif speaking at IEEE SoftVerse, University of Jordan, Amman, November 2026',
    photos: [
      {
        file: 'mohammad-noor-ai-software-engineer-talk-university-of-jordan-2026.jpg',
        alt: 'Mohammad Noor Abu Khlaif on stage with a microphone, in front of a slide that says “Frameworks get old.”',
      },
      {
        file: 'mohammad-noor-ai-writes-code-university-of-jordan-2026.jpg',
        alt: 'Mohammad Noor Abu Khlaif holding out a hand to the audience, in front of a slide that says “Writing syntax got you hired. AI writes it for free.”',
      },
      {
        file: 'mohammad-noor-opening-ai-talk-university-of-jordan-2026.jpg',
        alt: 'Mohammad Noor Abu Khlaif beside the lectern, looking up at the opening slide, “Hi, I’m Noor. Software engineer at Expedia Group.”',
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
    place: 'University of Jordan, Amman',
    photoCaption: 'Mohammad Noor Abu Khlaif speaking to engineering students at the University of Jordan, Amman, May 2024, and at Technology Career Path by Next Step, Amman, November 2022',
    photos: [
      {
        file: 'mohammad-noor-tech-job-market-talk-university-of-jordan-2024.jpg',
        alt: 'Mohammad Noor Abu Khlaif talking to a full classroom, beside a slide that says “Required Basics (Takeaways)”',
      },
      {
        file: 'mohammad-noor-frontend-stack-next-step-amman-2022.jpg',
        alt: 'Mohammad Noor Abu Khlaif at the Next Step session in 2022, pointing at a slide titled “The Minimal Frontend Engineering Stack”',
        from: '2022-11-06',
      },
      {
        file: 'mohammad-noor-tech-job-market-next-step-amman-2022.jpg',
        alt: 'Mohammad Noor Abu Khlaif at the Next Step session in 2022, standing beside a slide titled “What will You Learn?”',
        from: '2022-11-06',
      },
    ],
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
    place: 'University of Jordan, Amman',
    photoCaption: 'Mohammad Noor Abu Khlaif speaking at Tech Day 4, University of Jordan, Amman, October 2022',
    photos: [
      {
        file: 'mohammad-noor-tech-day-4-talk-university-of-jordan-2022.jpg',
        alt: 'Mohammad Noor Abu Khlaif on stage with a microphone, behind large “TECH DAY 4” letters and beside the title slide “Cracking the Tech Job Interview”',
        from: '2022-10',
      },
      {
        file: 'mohammad-noor-tech-day-4-full-hall-university-of-jordan-2022.jpg',
        alt: 'The University of Jordan hall during Tech Day 4, seen from the back rows, full of students facing the stage',
        from: '2022-10',
      },
      {
        file: 'mohammad-noor-tech-day-4-group-university-of-jordan-2022.jpg',
        alt: 'Mohammad Noor Abu Khlaif in a group photo with students and organizers in front of the “TECH DAY 4” screen',
        from: '2022-10',
      },
    ],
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

// Four of the ten habits the room votes on in "Are You Learning the Wrong Things?", word for word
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

// The first four sentences of a message Yanal sent after the HTU workshop.
// Every word is his: [[light up]] a phrase, never change the text
export const workshopQuote = {
  name: 'Yanal Alqawasmi',
  profile: 'https://www.linkedin.com/in/yanal-alqawasmi-45bb2b389/',
  role: 'Computer science student',
  context: 'In the workshop at Al Hussein Technical University (HTU), December\u00a02026',
  talk: {
    title: 'Build Your First Real Website with AI',
    url: 'https://present.bynoor.io/first-website/',
  },
  paragraphs: [
    'One of the most helpful things for me is [[seeing how the job market engages with the subjects I study at university]].',
    'Today’s workshop was incredibly important and valuable for any student at this stage—especially given the rapid evolution of AI. The workshop highlighted these advancements and demonstrated how we can leverage them to [[build fully functional, ready-to-use websites]]. This is exactly the kind of skill we need to learn and develop before the "AI train" leaves us behind, as the technology is progressing so quickly.',
  ],
};

// Two paragraphs from a message Hala sent after IEEE SoftVerse. Every word is
// hers: [[light up]] a phrase, never change the text
export const organizerQuote = {
  name: 'Hala Shanak',
  profile: 'https://www.linkedin.com/in/hala-shanak-5a86023ab/',
  role: 'Chairwoman, IEEE Computer Society, University of Jordan',
  context: 'Organizer of IEEE SoftVerse, University of Jordan, November\u00a02026',
  talk: publishedTalks.find(({ url }) => url.endsWith('/ai-swe-2026/')),
  paragraphs: [
    'What made it particularly special was how you connected the rapid advancements in AI with the evolving role of software engineers, [[going beyond code generation]] to explore how AI can become a valuable partner in the development process.',
    'Your ability to [[bring real-world industry perspectives]] into the discussion made the session especially valuable for our attendees.',
  ],
};

// A comment from a former University of Jordan C++ student, left nearly a
// decade later on LinkedIn. Every word is hers: [[light up]] a phrase,
// never change the text
export const memoryQuote = {
  name: 'Farah AbuAkr',
  profile: 'https://www.linkedin.com/in/farah-abuakr-pmp-%C2%AE-7a8aa614b/',
  commentUrl: 'https://lnkd.in/p/dsgievZW',
  role: 'Project Manager at Sulzer',
  context: 'Former C++ student, University of Jordan',
  taught: '2013–2017',
  taughtLabel: 'C++ classes, University of Jordan',
  remembered: '2026',
  rememberedLabel: 'A decade later, Dec 2026',
  text: 'I [[still remember]] the exceptional C++ classes!',
};

export const speakerFaqs = [
  {
    question: 'Do you speak at university and student events in Jordan?',
    answer:
      'Yes. In 2026 Mohammad Noor Abu Khlaif gave three AI sessions in Amman: "The AI-Augmented Software Engineer: Beyond Code Generation" at IEEE SoftVerse, University of Jordan, in November, "Are You Learning the Wrong Things?" with IEEE SIGHT at Applied Science University (ASU) in December, and "Build Your First Real Website with AI: From Idea to Live URL" at Al Hussein Technical University (HTU) in December. Before that he gave career talks to students at the University of Jordan in 2022 and 2024, and with Next Step in Amman in 2022. He is a University of Jordan Computer Engineering alumnus, has been teaching students programming since 2013, and is available for university events, IEEE student branches, developer clubs, schools, hackathons, and bootcamps across Jordan.',
  },
  {
    question: 'What is "Are You Learning the Wrong Things?" about?',
    answer:
      'It is a talk for students on how to use AI like an engineer. It covers what a junior engineer needs in 2026, three basics university often skips (Git and pull requests, APIs, and one language with SQL), and the AI stack in plain words: LLMs, Model Context Protocol (MCP), skills, agents, and autonomous agents. The room votes on ten habits, wrong thing or right thing, and sees how to plan, build, and check a project with AI. The slides are at https://present.bynoor.io/learn-right/.',
  },
  {
    question: 'What is his experience with AI in real companies?',
    answer:
      'He is a Software Development Engineer III at Expedia Group, where he created The Wizard, an internal AI developer platform that turned major Java upgrades from weeks of work into hours. He was named Expedia Group’s first GitHub Copilot Champion (2024) and first AI Champion (2026), and has trained hundreds of engineers on AI-assisted development.',
  },
  {
    question: 'What topics can you present or run workshops on?',
    answer:
      'Programming for beginners (Python, C++, Java), problem solving, Git and teamwork, the tech job market, CVs and technical interviews, choosing a career path, communication and student leadership, side projects, and teaching online. For engineering teams: platform engineering and high-scale SDKs, API design, modern Java and Kotlin, engineering leadership and hiring, and AI, from AI-augmented software engineering to Model Context Protocol (MCP) servers, autonomous agents, and hands-on workshops with GitHub Copilot, Claude, Codex, and Cursor. If your event needs something close to these, ask.',
  },
  {
    question: 'Do you present in Arabic, English, or both?',
    answer:
      'Both. Mohammad Noor Abu Khlaif is a native Arabic speaker with professional working fluency in English. He teaches 18.7K+ learners in Arabic on YouTube (Code with Noor) and can give a talk or workshop in Arabic, English, or a mix of both.',
  },
  {
    question: 'I am looking for a programming trainer or workshop instructor in Amman. Can you help?',
    answer:
      'Yes. Mohammad Noor Abu Khlaif has taught programming since 2013, online and in person, in Arabic and English. From 2013 to 2017 he was a volunteer programming instructor at the University of Jordan, teaching C++ to classes of about 150 students, and Java, data structures, and algorithms to smaller groups. In 2020 and 2021 he taught Python for SHAI Club. He is available for hands-on workshops at student clubs, universities, schools, bootcamps, and companies in Amman and across Jordan, on programming basics, Git, backend development, interview practice, and practical AI. Tell him who will attend and what they should be able to do afterwards, and the workshop is planned around that.',
  },
  {
    question: 'How do I invite Mohammad Noor Abu Khlaif to an event in Jordan, and what should I send?',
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
];

export const shortBio =
  "Mohammad Noor Abu Khlaif is an SDE III and Expedia Group's first AI Champion, formerly at Amazon. Based in Amman, he builds AI-powered engineering platforms, teaches 18.7K+ learners on Code with Noor, and speaks on programming, software careers, engineering, and practical AI.";

/** Changes whenever the words on either speaking page do. Shown on the page, and in its markup */
export const UPDATED = '2026-12-31';

/** The photo at the top of both pages: he is on stage, and the slide says who he is */
export const STAGE_PHOTO = 'mohammad-noor-hi-im-noor-ieee-softverse-2026.jpg';

/** An email with the organizer's questions already in it */
export const inviteLink = ({ subject, lines }) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;

// Every word on /speaking/ that is not in a list above. SpeakingPage.astro draws
// both languages, so arabicPage in speaking-ar.js has the same keys
export const englishPage = {
  lang: 'en',
  url: SPEAKER_URL,
  title: 'AI & Tech Speaker in Jordan | Mohammad Noor Abu Khlaif',
  description:
    'Invite Mohammad Noor Abu Khlaif for AI, software & career talks & workshops in Amman or online: student events, meetups, conferences & teams. Arabic & English.',
  breadcrumb: 'Speaking & Workshops',
  heading: 'AI & Tech Speaker and Trainer in Jordan',
  lede: 'Talks and hands-on workshops on AI, programming, software careers, engineering, and leadership, for students, universities, tech communities, conferences, and engineering teams.',
  where: 'Amman, Jordan, or online. In English or Arabic.',
  photo: {
    alt: 'Mohammad Noor Abu Khlaif walking on stage with a microphone, in front of a slide that says “Hi, I’m Noor. Software engineer at Expedia Group.”',
    caption: 'On stage at IEEE SoftVerse, University of Jordan, November 2026',
  },
  about: [
    shortBio,
    'At Expedia Group he created The Wizard, an internal AI platform that turned major Java upgrades from weeks of work into hours, and he has trained hundreds of engineers on AI-assisted development. He studied Computer Engineering at the University of Jordan, and from 2013 to 2017 he taught C++ there as a volunteer, to classes of about 150 students.',
  ],
  facts: quickFacts,
  studentTopics,
  workshops,
  teamTopics,
  habits,
  faqs: speakerFaqs,
  service: {
    name: 'Tech Talks, Workshops & Training in Jordan',
    description:
      'Bilingual (English and Arabic) talks, workshops, and training on programming, software careers, engineering, leadership, and AI, for students, universities, and student events in Amman and across Jordan, IEEE chapters, developer clubs, tech communities, schools, bootcamps, hackathons, tech conferences, and engineering teams.',
    types: [
      'Speaker for University & Student Events',
      'Tech Community & Developer Meetup Talks',
      'Keynote & Tech Conference Speaking',
      'Programming Workshops & Training',
      'Technical Interview & Career Talks',
      'Corporate Training for Software Teams',
      'Hands-On AI Workshops',
      'Podcast Guest & Technical Panelist',
    ],
    audiences: [
      'University and Computer Science Students in Jordan',
      'IEEE Student Branches, Student Clubs, and Schools',
      'Tech Communities, Developer Meetups, Bootcamps, and Hackathons',
      'Tech Conference Organizers and Attendees',
      'Software Engineering Teams, Companies, and Engineering Leaders',
    ],
    catalog: 'Talks and workshops',
    talks: 'Published Talks by Mohammad Noor Abu Khlaif',
  },
  invite: {
    subject: 'Invitation to speak',
    lines: ['Hi Noor,', '', 'Event:', 'Date:', 'Place, or online:', 'Who will attend, and how many:', 'Language (English, Arabic or both):', 'Topic, if you have one:', ''],
  },
  words: {
    skip: 'Skip to main content',
    home: 'Back to bynoor.io',
    book: 'Book a 30-min intro call',
    email: 'Email me about your event',
    newTab: '(opens in a new tab)',
    onThisPage: 'On this page',
    jump: { talks: 'Talks given', students: 'Student events', workshops: 'Workshops', teams: 'Conferences & teams', faq: 'Questions', invite: 'Invite me' },
    who: 'Who is Mohammad Noor Abu Khlaif?',
    facts: 'Speaker quick facts',
    copyBio: 'Copy the bio',
    bioCopied: 'Bio copied',
    talks: 'Talks I Have Given',
    talksIntro: 'The three newest are about AI, all given in Amman in 2026. I can give any of these again, fitted to the people in your room. The slides are all on present.bynoor.io.',
    early: 'And an early one:',
    at: 'at',
    vote: 'Try a minute of a recent talk',
    voteIntro: ['In', 'the whole room votes on ten habits. Here are four of them. What would you shout?'],
    wrong: 'Wrong thing',
    right: 'Right thing',
    isWrong: 'It’s the wrong thing.',
    isRight: 'It’s the right thing.',
    score: 'You got {right} of {total}.',
    heard: 'From people who were in the room',
    heardTalk: 'See the talk:',
    heardWorkshop: 'See the workshop:',
    heardComment: 'Read her comment on LinkedIn',
    students: 'For University & Student Events in Jordan',
    studentsIntro: 'For talks, workshops, career days, hackathons, and IEEE student branch or developer club meetups in Amman and anywhere in Jordan. These are topics I can prepare for your event, each from something I have built, taught or led.',
    seeTalks: 'See the talks I have given',
    workshops: 'Hands-On Workshops & Training in Jordan',
    workshopsIntro: 'For the days when listening is not enough. Everyone brings a laptop, builds something, and leaves with it working. At your university, school, club, or company, in Amman, anywhere in Jordan, or online.',
    teams: 'For Conferences & Engineering Teams',
    teamsIntro: 'I have built software at Expedia Group, Amazon, and Atypon since 2017: services for millions of users, SDKs handling millions of daily requests, and The Wizard. I can prepare any of these for your team or conference.',
    ownIdea: 'Something else in mind?',
    ownIdeaText: 'If your event needs something close to these, tell me about it and we can shape it together.',
    ownIdeaLink: 'Send me your idea',
    faq: 'Organizer FAQ',
    faqMore: 'Is your question not here?',
    faqLink: 'Ask me by email',
    invite: 'Invite me to your event',
    inviteText: 'Send the date, the place, who will attend, the language, and a topic if you have one. If you are not sure about the topic, we can choose it together on a short call.',
    channels: 'Organizer contact channels',
    channelNames: Object.fromEntries(organizerChannels.map(({ id, label }) => [id, label])),
    connect: 'All ways to connect',
    updated: 'Last updated',
    updatedOn: '31 December 2026',
  },
};
