/** The homepage sections people look for, in the order they appear */
export const sections = [
  { label: 'Impact', id: 'highlights' },
  { label: 'Projects', id: 'projects' },
  { label: 'Journey', id: 'journey' },
  { label: 'Learn with me', id: 'teach' },
  { label: 'Work with me', id: 'work-with-me' },
];

/** `key` matches the page's `active`, `mark` its drawing in SiteMark.astro */
export const guides = [
  {
    key: 'kit',
    mark: 'Kit',
    label: 'Interview prep kit',
    desc: 'My cheat sheets for coding interviews',
    href: '/technical-interview-preparation-kit/',
  },
];
