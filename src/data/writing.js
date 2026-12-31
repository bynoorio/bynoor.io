import { audienceQuote, organizerQuote, workshopQuote } from './speaking.js';

/**
 * Canonical registry for /writing/ and its articles.
 * Each article stands on its own and answers one `question`. `talks` are the ones it grew out of, newest first:
 * an article can retell more than one, and links to every deck.
 */
export const WRITING_BASE = 'https://bynoor.io/writing/';
export const WRITING_UPDATED = '2026-12-31';
export const WRITING_UPDATED_LABEL = '31 December 2026';

/**
 * What we built in the HTU workshop. The site is on GitHub Pages; its database
 * stays connected only for a while, so the text around `demo` has to say so.
 * `commits` are the real ones, by step. Step 6 has no commit of its own there.
 */
export const PROJECT = {
  repo: 'https://github.com/mohnoor94/partner-finder',
  demo: 'https://mohnoor94.github.io/partner-finder/',
  commits: {
    1: '85c90b2b75854e17fd565a1086820d8b87b2501d',
    2: '44511fdb2ddee1744eeb366c06d1c58c21da5114',
    3: 'b8c884b6420bd15a7e2919578867bc552dd117fc',
    4: '21793f49f5f4a7536315f33cb8bf4fbfc4f0ecbd',
    5: 'af66a21e897e4f6becefdb09a393cba45fcef65a',
  },
};

export const articles = [
  {
    slug: 'build-your-first-website-with-ai',
    title: 'Build Your First Real Website with AI: From Idea to Live URL',
    shortTitle: 'Build Your First Real Website with AI',
    seoTitle: 'Build a Website with AI, Step by Step | Noor Abu Khlaif',
    description:
      'Build a real website with AI, from an empty folder to a live link: Git, SPEC.md, AGENTS.md, a design skill, Supabase with MCP, and GitHub Pages.',
    type: 'TechArticle',
    question: 'How do you build a real website with AI?',
    answer:
      'Work in six small steps and save each one with Git: start a repository, write a short SPEC.md, build an ugly version with fake data, redesign it with a skill, save real data in Supabase, and publish it on GitHub Pages. In every step you decide, AI types, and you check.',
    excerpt:
      'The best website you’ve ever built lives on your laptop, and you’re its only visitor. Six steps, six commits, and we open the door.',
    facts: [
      ['You need', 'A little HTML, CSS and JavaScript, and one database course survived'],
      ['Tools', 'Git, GitHub, any AI editor or CLI, and Supabase'],
      ['Cost', 'Free to start: GitHub Pages and Supabase both have free plans'],
      ['You end with', 'A public link that saves real data and opens on any phone'],
    ],
    card: 'first-website',
    cardAlt:
      'Build Your First Real Website with AI: a robot at a desk under a lamp, Lina beside it, and Omar and Mom coming in through an open door.',
    kicker: 'Hands-on guide',
    audience: 'Students & builders',
    readTime: '18 min read',
    cta: 'Read the guide',
    datePublished: '2026-12-31',
    dateLabel: 'Dec 2026',
    project: PROJECT,
    quotes: [workshopQuote],
    art: 'door',
    talks: [
      { slug: 'first-website', event: 'Al Hussein Technical University (HTU), Amman', when: 'December 2026', date: '2026-12' },
    ],
    heroPhoto: 'mohammad-noor-first-website-workshop-htu-amman-2026.jpg',
    heroPhotoAlt:
      'Mohammad Noor Abu Khlaif smiling beside a screen that asks “https:// What will you put here?” with a QR code to present.bynoor.io/first-website.',
    heroPhotoCaption:
      'Live workshop at Al Hussein Technical University (HTU), Amman, December 2026',
    about: [
      'AI-Assisted Web Development',
      'Git and GitHub',
      'SPEC.md and AGENTS.md',
      'Agent Skills',
      'Model Context Protocol (MCP)',
      'Supabase',
      'GitHub Pages',
    ],
    toc: [
      { id: 'the-locked-house', label: 'A website nobody can open' },
      { id: 'linas-problem', label: 'Pick a small, real problem' },
      { id: 'building-not-gambling', label: 'You decide. AI types. You check.' },
      { id: 'step-1-start', label: '1. Set up Git and GitHub' },
      { id: 'step-2-plan', label: '2. Write a SPEC.md first' },
      { id: 'step-3-build', label: '3. Build it ugly, with fake data' },
      { id: 'step-4-design', label: '4. Design it with a skill' },
      { id: 'step-5-save', label: '5. Save data: Supabase and MCP' },
      { id: 'step-6-ship', label: '6. Publish on GitHub Pages' },
      { id: 'six-commits', label: 'Six commits. One real site.' },
      { id: 'questions', label: 'Quick questions' },
    ],
    faq: [
      {
        q: 'Can I build a website with AI for free?',
        a: 'Yes, for a first project. GitHub Pages is free for a public repository, Supabase has a free plan, and most AI tools have a free tier with limits. When you hit one in the middle of a step, your last commit is safe, and another AI can take over.',
      },
      {
        q: 'Do I need to know how to code?',
        a: 'You need enough to check. If you’ve touched HTML, CSS and JavaScript and survived one database course, you’re ready. AI types, but somebody has to read what it typed and say no, and that somebody is you.',
      },
      {
        q: 'What is the difference between SPEC.md, AGENTS.md and SKILL.md?',
        a: 'SPEC.md is about the project: what you’re building, for whom, and what you left out. AGENTS.md is a note to any AI that opens the folder: read the spec first, ask before adding things. SKILL.md is an expert’s playbook for one kind of work, like design.',
      },
      {
        q: 'Which AI is best for building a website?',
        a: 'The one you have open. I used Antigravity for two steps and Claude for the next two, on the same project, and the project didn’t care. Keep the decisions in your folder instead of the chat, and you can change AI any day.',
      },
      {
        q: 'Is it safe to put a Supabase key in a public website?',
        a: 'The publishable key, yes: it’s made to be public. What protects your data is the rules on the table (Row Level Security): visitors can read and post cards, nothing else. The secret key never goes in the page or on GitHub.',
      },
    ],
  },
  {
    slug: 'are-you-learning-the-wrong-things',
    title: 'Are You Learning the Wrong Things?',
    shortTitle: 'Are You Learning the Wrong Things?',
    seoTitle: 'What Junior Developers Need in 2026 | Noor Abu Khlaif',
    description:
      'What a junior software engineer should learn in 2026, now that AI writes the syntax: Git, APIs, SQL, the AI stack in plain words, and ten habits to test.',
    type: 'Article',
    question: 'What should a junior software engineer learn in 2026?',
    answer:
      'The old foundation still counts: one language, problem solving, OOP, databases, and soft skills. Add what university usually skips: Git and pull requests, APIs, and SQL inside a real app. Then the new part: use AI on purpose, explain the result out loud, and prove it’s right. Memorizing syntax is the wrong thing.',
    excerpt:
      'Syntax got you hired. Now AI writes it for free. Shout a salary, see where the junior bar went, and vote on ten habits. Some are traps.',
    card: 'learn-right',
    cardAlt:
      'Are You Learning the Wrong Things? A robot on a stage holds up two signs, Wrong and Right, and the audience votes.',
    kicker: 'Career & learning',
    audience: 'Students & junior engineers',
    readTime: '15 min read',
    cta: 'Read the essay',
    datePublished: '2026-12-31',
    dateLabel: 'Dec 2026',
    quotes: [audienceQuote],
    art: 'signs',
    talks: [
      { slug: 'learn-right', event: 'IEEE SIGHT at Applied Science University (ASU), Amman', when: 'December 2026', date: '2026-12' },
    ],
    heroPhoto: 'mohammad-noor-learn-right-talk-asu-amman-2026.jpg',
    heroPhotoAlt:
      'Mohammad Noor Abu Khlaif beside a slide that crosses out “Finish the full course first. Then start a real project.” as wrong.',
    heroPhotoCaption:
      'Speaking at IEEE SIGHT, Applied Science University (ASU), Amman, December 2026',
    about: [
      'Software Engineering Careers',
      'Learning to Code with AI',
      'Junior Software Engineering',
      'Git and GitHub',
      'Model Context Protocol (MCP)',
      'AI Agents',
      'Large Language Models',
    ],
    toc: [
      { id: 'the-salary-gap', label: 'Shout a number' },
      { id: 'the-bar-moved', label: 'What a junior needs in 2026' },
      { id: 'what-university-skips', label: 'What university skips' },
      { id: 'the-ai-stack', label: 'LLMs, MCP, skills, agents' },
      { id: 'ten-times-multiplier', label: 'AI is a multiplier' },
      { id: 'beyond-code', label: 'Seven ways beyond code' },
      { id: 'take-this-home', label: 'So, are you?' },
      { id: 'questions', label: 'Quick questions' },
    ],
    faq: [
      {
        q: 'Is it still worth learning to code in 2026?',
        a: 'Yes. AI types the syntax, so what’s left is deciding what to build, reading what came back, and proving it’s right. You can’t do any of the three without the foundation. What stopped being worth it is memorizing syntax for its own sake.',
      },
      {
        q: 'Will AI replace junior developers?',
        a: 'It replaced one proof: “my code works” isn’t enough anymore. The juniors who stand out can explain the code, use AI on purpose, and catch its mistakes. That used to be a senior’s job. Now it’s the interview.',
      },
      {
        q: 'Which programming language should I learn first?',
        a: 'One. Python, JavaScript, Java or C++ are all fine. Pick one, go deep enough to debug it and ship something with it, and add SQL. The language is not the point. Going deep is.',
      },
      {
        q: 'Is it cheating to use AI for my graduation project?',
        a: 'Check your university’s rules first. My answer: using AI is not cheating. Shipping code you can’t explain is. If somebody points at line 12 and asks why, you should have an answer.',
      },
      {
        q: 'What is the difference between an LLM and an AI agent?',
        a: 'An LLM answers you. An agent gets a goal, uses tools, reads the result, and tries again until it’s done. MCP is the plug it uses to reach your tools, and a skill is a playbook it can reuse.',
      },
    ],
  },
  {
    slug: 'how-to-review-ai-generated-code',
    title: 'AI Wrote It. You Own It: How to Review AI-Generated Code',
    shortTitle: 'AI Wrote It. You Own It.',
    seoTitle: 'How to Review AI-Generated Code | Noor Abu Khlaif',
    description:
      'How to review AI-generated code before it pages you at 3 AM: a real-looking pull request with two bugs, a seven-question checklist, and a PR template.',
    type: 'TechArticle',
    question: 'How do you review AI-generated code?',
    answer:
      'Start before the code: ask what can break. Keep the change small enough to read in five minutes. Then check what AI skips quietly: who is allowed to do this, what happens if it runs twice, what happens when something is missing, and whether everything it calls exists. Attack it with hostile tests and a fresh chat, read every line, and let a human merge.',
    excerpt:
      'The test was green, and at 3:07 AM the phone rings for you. Find the two bugs, take the checklist, and hear about a fire and a wizard.',
    card: 'review-ai-code',
    cardAlt:
      'AI Wrote It. You Own It. Somebody sits up in bed at 3:07 AM reaching for a ringing phone, while the robot leaves through the door.',
    kicker: 'Engineering',
    audience: 'Engineers & teams',
    readTime: '10 min read',
    cta: 'Take the call',
    datePublished: '2026-12-31',
    dateLabel: 'Dec 2026',
    quotes: [organizerQuote],
    art: 'call',
    talks: [
      { slug: 'ai-swe-2026', title: 'The AI-Augmented Software Engineer: Beyond Code Generation', event: 'IEEE SoftVerse, University of Jordan, Amman', when: 'November 2026', date: '2026-11' },
    ],
    heroPhoto: 'mohammad-noor-ai-software-engineer-talk-university-of-jordan-2026.jpg',
    heroPhotoAlt:
      'Mohammad Noor Abu Khlaif on stage with a microphone, in front of a slide that says “Frameworks get old.”',
    heroPhotoCaption: 'Speaking at IEEE SoftVerse, University of Jordan, Amman, November 2026',
    about: [
      'Code Review',
      'AI-Generated Code',
      'AI-Assisted Software Development',
      'Insecure Direct Object Reference (IDOR)',
      'Race Condition',
      'Java4Shell',
      'AI Developer Platforms',
    ],
    toc: [
      { id: 'three-am', label: '3:07 AM' },
      { id: 'would-you-merge-pr-12', label: 'Would you merge PR #12?' },
      { id: 'before-while-after', label: 'Start before the code' },
      { id: 'checklist', label: 'The seven-question checklist' },
      { id: 'java4shell', label: 'A fire: Java4Shell' },
      { id: 'the-wizard', label: 'A wizard, for hundreds of apps' },
      { id: 'paid-for-judgment', label: 'Paid for judgment' },
      { id: 'questions', label: 'Quick questions' },
    ],
    faq: [
      {
        q: 'Can AI review its own code?',
        a: 'Not in the same chat. That one defends its own work. A fresh chat with one order, “find the holes in this diff,” finds real things. Then a human reads it, because two AIs agreeing still leaves nobody who understands what is about to ship.',
      },
      {
        q: 'What bugs does AI-generated code usually have?',
        a: 'In my experience, not typos. The ones nobody asked about: a missing check on who owns the record, two requests at the same time, a call that fails halfway, or a command that doesn’t exist. The code looks clean, and that’s the problem.',
      },
      {
        q: 'How big should an AI-generated pull request be?',
        a: 'Small enough to review in about five minutes. If AI drops 400 lines on you, send it back and ask for one piece at a time.',
      },
      {
        q: 'Who is responsible when AI-generated code breaks?',
        a: 'Whoever merged it. Production pages you, not the model. That’s also why the review is the job now, and not the boring part before it.',
      },
      {
        q: 'Should an AI agent merge its own pull requests?',
        a: 'Not where I work. The Wizard, our internal platform at Expedia Group, can prepare an upgrade on its own from start to pull request, and it says which parts need a human. A person still reviews before anything merges. Always.',
      },
    ],
  },
];

export const articleUrl = (slug) => `${WRITING_BASE}${slug}/`;

export const articleBySlug = (slug) => {
  const found = articles.find((item) => item.slug === slug);
  if (!found) throw new Error(`Unknown article slug: ${slug}`);
  return found;
};

export const articleByTalkSlug = (talkSlug) =>
  articles.find((item) => item.talks.some(({ slug }) => slug === talkSlug)) ?? null;

export const talkUrl = (slug) => `https://present.bynoor.io/${slug}/`;

/**
 * All ten habits from "Are You Learning the Wrong Things?" in exact order,
 * grouped by checkpoint (0, 1, 2).
 */
export const allTenHabits = [
  {
    n: 0,
    checkpoint: 0,
    claim: 'Finish the full course first. Then start a real project.',
    right: false,
    why: 'Courses teach syntax. Real problems teach engineering. Do both at once.',
  },
  {
    n: 1,
    checkpoint: 0,
    claim: 'Let AI write code for your graduation project.',
    right: true,
    why: 'Using AI is not cheating. Shipping code you cannot explain is.',
  },
  {
    n: 2,
    checkpoint: 1,
    claim: 'Open a pull request to yourself. Then approve it.',
    right: true,
    why: 'One clean diff of everything you and AI changed. Read it like a stranger wrote it.',
  },
  {
    n: 3,
    checkpoint: 1,
    claim: 'Give the agent access to everything. More context, better code.',
    right: false,
    why: 'More context, yes. More access, no. Give it only what the task needs.',
  },
  {
    n: 4,
    checkpoint: 1,
    claim: 'One AI writes the PR. A second AI approves it. Merge.',
    right: false,
    why: 'Two AIs agreeing still leaves zero humans who understand what is about to ship.',
    ps: '* well, at least not yet...',
  },
  {
    n: 5,
    checkpoint: 1,
    claim: 'The AI code works, but you cannot explain it. Delete it.',
    right: true,
    why: 'Then write it again yourself. While you are learning, understanding beats shipping.',
  },
  {
    n: 6,
    checkpoint: 2,
    claim: 'Ask the AI that wrote the code to review it. It knows the code best.',
    right: false,
    why: 'The same chat defends its own code. Use a fresh prompt to hunt bugs, then read it.',
  },
  {
    n: 7,
    checkpoint: 2,
    claim: 'Your first prompt should not ask for code.',
    right: true,
    why: 'First ask how it can fail. Planning is cheaper than Day-1 firefighting.',
  },
  {
    n: 8,
    checkpoint: 2,
    claim: 'Tell AI to attack your own project.',
    right: true,
    why: 'Happy-path tests prove it runs. Hostile tests prove it survives real users.',
  },
  {
    n: 9,
    checkpoint: 2,
    claim: 'Only submit code you wrote yourself.',
    right: false,
    why: 'It does not matter who typed it. It matters who can explain it.',
  },
];
