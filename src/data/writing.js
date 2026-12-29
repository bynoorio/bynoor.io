/**
 * Canonical registry for /writing/ and its articles.
 * Each article stands on its own; linking it to a talk is optional via talkSlug/talkUrl.
 */
export const WRITING_BASE = 'https://bynoor.io/writing/';
export const WRITING_UPDATED = '2026-12-29';
export const WRITING_UPDATED_LABEL = '29 December 2026';

export const articles = [
  {
    slug: 'build-your-first-website-with-ai',
    title: 'Build Your First Real Website with AI: From Idea to Live URL',
    shortTitle: 'Build Your First Real Website with AI',
    seoTitle: 'Build Your First Real Website with AI | Noor Abu Khlaif',
    description:
      'A step-by-step guide to building and shipping a real website with AI: Git, SPEC.md, AGENTS.md, design skills, Supabase with MCP, and GitHub Pages.',
    excerpt:
      'Start from an empty folder and end with a live link that opens on any phone. Six commits, plain-English prompts, and a workflow that works with any AI tool.',
    card: 'first-website',
    cardAlt:
      'Build Your First Real Website with AI: six glowing commit points leading from an empty folder to a live URL.',
    kicker: 'Hands-on guide',
    audience: 'Students & builders',
    readTime: '15 min read',
    cta: 'Read the guide',
    datePublished: '2026-12-29',
    dateLabel: 'Dec 2026',
    talkSlug: 'first-website',
    talkUrl: 'https://present.bynoor.io/first-website/',
    talkEvent: 'Al Hussein Technical University (HTU), Amman',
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
      { id: 'the-locked-house', label: 'It works on my laptop' },
      { id: 'linas-problem', label: 'The night before the deadline' },
      { id: 'building-not-gambling', label: 'You decide. AI types. You check.' },
      { id: 'step-1-start', label: '1. Start with a save' },
      { id: 'step-2-plan', label: '2. Plan before you prompt' },
      { id: 'step-3-build', label: '3. Build with fake data first' },
      { id: 'step-4-design', label: '4. Design, skills, and switching AI' },
      { id: 'step-5-save', label: '5. Save real data with MCP' },
      { id: 'step-6-ship', label: '6. Open the door' },
      { id: 'six-commits', label: 'Six commits. One real site.' },
    ],
  },
  {
    slug: 'are-you-learning-the-wrong-things',
    title: 'Are You Learning the Wrong Things?',
    shortTitle: 'Are You Learning the Wrong Things?',
    seoTitle: 'Are You Learning the Wrong Things? | Noor Abu Khlaif',
    description:
      'What junior software engineers need in 2026: Git, APIs, SQL, the AI stack in plain words, ten habits to test yourself on, and using AI beyond code.',
    excerpt:
      'Writing syntax used to get you hired. AI writes it for free now. Here is what actually separates junior offers in 2026, with ten habits you can test yourself on.',
    card: 'learn-right',
    cardAlt:
      'Are You Learning the Wrong Things? A glowing rising bar marking what junior software engineers need in 2026.',
    kicker: 'Career & learning',
    audience: 'Students & junior engineers',
    readTime: '11 min read',
    cta: 'Read the essay',
    datePublished: '2026-12-19',
    dateLabel: 'Dec 2026',
    talkSlug: 'learn-right',
    talkUrl: 'https://present.bynoor.io/learn-right/',
    talkEvent: 'IEEE SIGHT at Applied Science University (ASU), Amman',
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
    ],
    toc: [
      { id: 'the-salary-gap', label: 'The salary gap' },
      { id: 'the-bar-moved', label: 'The junior bar moved' },
      { id: 'what-university-skips', label: 'What university skips' },
      { id: 'the-ai-stack', label: 'The AI stack in plain words' },
      { id: 'ten-times-multiplier', label: 'AI is a 10x multiplier' },
      { id: 'beyond-code', label: 'Seven ways beyond code' },
      { id: 'take-this-home', label: 'Take this home' },
    ],
  },
  {
    slug: 'ai-augmented-software-engineer',
    title: 'The AI-Augmented Software Engineer: Beyond Code Generation',
    shortTitle: 'The AI-Augmented Software Engineer',
    seoTitle: 'The AI-Augmented Software Engineer | Noor Abu Khlaif',
    description:
      'Beyond code generation: reviewing AI-written code, Java4Shell, building The Wizard at scale, and why engineers are paid for judgment, not typing.',
    excerpt:
      'When AI writes ten times as much code, typing stops being the bottleneck. A field guide to reviewing diffs, running AI in production, and owning what ships.',
    card: 'ai-swe',
    cardAlt:
      'The AI-Augmented Software Engineer: Beyond code generation, with a glowing code review line.',
    kicker: 'Engineering & production AI',
    audience: 'Software engineers & teams',
    readTime: '9 min read',
    cta: 'Read the essay',
    datePublished: '2026-11-24',
    dateLabel: 'Nov 2026',
    talkSlug: 'ai-swe-2026',
    talkUrl: 'https://present.bynoor.io/ai-swe-2026/',
    talkEvent: 'IEEE SoftVerse, University of Jordan, Amman',
    heroPhoto: 'mohammad-noor-ai-software-engineer-talk-university-of-jordan-2026.jpg',
    heroPhotoAlt:
      'Mohammad Noor Abu Khlaif on stage with a microphone, in front of a slide that says “Frameworks get old.”',
    heroPhotoCaption:
      'Speaking at IEEE SoftVerse, University of Jordan, Amman, November 2026',
    about: [
      'AI-Augmented Software Engineering',
      'Code Review',
      'Java4Shell',
      'AI Developer Platforms',
      'Model Context Protocol (MCP)',
      'Autonomous AI Agents',
    ],
    toc: [
      { id: 'read-before-you-write', label: 'Reading is the job' },
      { id: 'would-you-merge-pr-12', label: 'Would you merge PR #12?' },
      { id: 'beyond-code-generation', label: 'Typing is only the middle' },
      { id: 'the-production-ai-stack', label: 'The production AI stack' },
      { id: 'java4shell', label: 'War Story 1: Java4Shell' },
      { id: 'the-wizard', label: 'War Story 2: The Wizard' },
      { id: 'paid-for-judgment', label: 'Not for typing. For judgment.' },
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
  articles.find((item) => item.talkSlug === talkSlug) ?? null;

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
