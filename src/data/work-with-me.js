export const CAL_BASE = 'https://cal.com/mohammad-noor';
export const EMAIL = 'hi@bynoor.io';
export const RESUME_REQUEST = `mailto:${EMAIL}?subject=${encodeURIComponent('Resume request')}`;

/** What the page says before anything is picked: "Let's talk about your idea" */
const NO_TOPIC = 'your idea';

/** The visitor's words, said back to them: "my next interview" is "your next interview" */
export const saidBack = (topic) => (topic ? topic.replace(/\bmy\b/g, 'your') : NO_TOPIC);

/** phrase is in the visitor's words, as their email and booking notes say it */
export const needs = [
  {
    phrase: 'a website',
    title: 'A website',
    text: 'The words, the design, the build and the launch, all in your own voice.',
    see: [
      { label: 'areej.io', href: 'https://areej.io/' },
      { label: 'How I made areej.io', href: 'https://areej.io/noise-to-signal' },
      { label: 'HireFound', href: 'https://hirefound.com/' },
      { label: 'How I made HireFound', href: 'https://hirefound.com/finding-the-seat/' },
    ],
  },
  {
    phrase: 'an AI product',
    title: 'A product or AI system',
    text: 'Web apps, AI agents and MCP tools, built from the first idea to production.',
    see: [
      { label: 'The Wizard', href: '#room-wizard' },
      { label: 'Aura', href: 'https://aura.bynoor.io' },
      { label: 'Nebula', href: 'https://nebula.bynoor.io' },
    ],
  },
  {
    phrase: 'a second opinion',
    title: 'A second opinion',
    text: 'An honest review of your architecture or AI plans, before you commit to them.',
    see: [
      { label: 'What I leave behind', href: '#highlights' },
      { label: 'How I work', href: '#skills' },
    ],
  },
  {
    phrase: 'a talk or workshop',
    title: 'A talk or workshop',
    text: 'At your event, or hands-on with your team’s own code. In English or Arabic.',
    see: [
      { label: 'Talks and workshops in Jordan', href: '/speaking/' },
      { label: 'Slides', href: 'https://present.bynoor.io' },
    ],
  },
  {
    phrase: 'my next interview',
    title: 'Interview coaching',
    text: 'Mock interviews, system design practice and CV reviews, with someone who has interviewed at Amazon and Expedia.',
    see: [{ label: 'Interview prep kit', href: '/technical-interview-preparation-kit/' }],
  },
  {
    phrase: 'a role on my team',
    title: 'A Senior or Staff role',
    text: 'Full-time, in Amman, the Gulf, Europe, Canada, Australia or remote.',
    see: [
      { label: 'Ask for my resume', href: RESUME_REQUEST },
      { label: 'My journey', href: '#journey' },
    ],
  },
];

/** The email a visitor sends, already started */
export function messageLink(phrase = 'an idea') {
  const subject = encodeURIComponent(`Let's talk about ${phrase}`);
  const body = encodeURIComponent(`Hi Noor,\n\nI'd like to talk about ${phrase}.\n\n`);
  return `mailto:${EMAIL}?subject=${subject}&body=${body}`;
}

export const channels = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohnoor94' },
  { label: 'Instagram', href: 'https://www.instagram.com/bynoor.io' },
  { label: 'YouTube', href: 'https://www.youtube.com/@CodeWithNoor' },
  { label: 'GitHub', href: 'https://github.com/mohnoor94' },
  { label: 'X', href: 'https://x.com/mohnoor94' },
  { label: 'Stack Overflow', href: 'https://stackoverflow.com/users/2847543/mohammad-noor' },
];
