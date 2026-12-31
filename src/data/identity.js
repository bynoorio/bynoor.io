/**
 * Who Noor is, as search engines and AI assistants read it.
 *
 * Every page describes the same person with the same words, so they are written
 * once, here. State only what a reader can check: on the page, on a profile in
 * `sameAs`, or at a link in `appearances`.
 */
export const PERSON_ID = 'https://bynoor.io/#person';
export const YOUTUBE_URL = 'https://www.youtube.com/@CodeWithNoor';

const contact = (contactType, url, more = {}) => ({
  '@type': 'ContactPoint',
  contactType,
  url,
  availableLanguage: ['en', 'ar'],
  ...more,
});

/**
 * Events Noor has spoken at. `proof` is a page somebody else published about
 * it; leave it out until there is one, and never link a page that is not about
 * the event. `recap` is Noor's own post about it. Both must open without an
 * account. Each was over in a day, so `date` is also when it ended. Newest
 * first: a talk's card is about the first entry with its slides, and lists the
 * others as earlier times it was given.
 */
export const appearances = [
  {
    event: 'Al Hussein Technical University (HTU)',
    session: 'Build Your First Real Website with AI: From Idea to Live URL',
    date: '2026-12-29',
    when: { en: 'December 2026', ar: 'كانون الأول 2026' },
    place: 'Al Hussein Technical University (HTU), Amman',
    placeAr: 'جامعة الحسين التقنية (HTU)، عمّان',
    organizer: 'Al Hussein Technical University (HTU)',
    organizerUrl: 'https://www.htu.edu.jo',
    slides: 'https://present.bynoor.io/first-website/',
    recap: {
      href: 'https://www.linkedin.com/posts/mohnoor94_ai-softwareengineering-jordantech-activity-7544445613657198592-L3No',
      en: 'My photos and recap on LinkedIn',
      ar: 'صور وملخّص على LinkedIn',
    },
  },
  {
    event: 'IEEE SIGHT at Applied Science University (ASU)',
    session: 'Are You Learning the Wrong Things?',
    date: '2026-12-23',
    when: { en: 'December 2026', ar: 'كانون الأول 2026' },
    place: 'Applied Science University, Amman',
    placeAr: 'جامعة العلوم التطبيقية، عمّان',
    organizer: 'IEEE SIGHT, Applied Science University',
    organizerUrl: 'https://www.instagram.com/ieee.sight.asu/',
    slides: 'https://present.bynoor.io/learn-right/',
    proof: {
      href: 'https://www.instagram.com/reel/Dhac3mKMQDF/',
      en: 'Video by IEEE SIGHT ASU',
      ar: 'فيديو من IEEE SIGHT في جامعة العلوم التطبيقية',
    },
    recap: {
      href: 'https://www.linkedin.com/posts/mohnoor94_ai-softwareengineering-jordantech-activity-7542936262660296704-QqhM',
      en: 'My photos and recap on LinkedIn',
      ar: 'صور وملخّص على LinkedIn',
    },
  },
  {
    event: 'IEEE SoftVerse',
    session: 'The AI-Augmented Software Engineer: Beyond Code Generation',
    date: '2026-11-24',
    when: { en: 'November 2026', ar: 'تشرين الثاني 2026' },
    place: 'University of Jordan, Amman',
    placeAr: 'الجامعة الأردنية، عمّان',
    organizer: 'IEEE Computer Society, University of Jordan',
    organizerUrl: 'https://www.linkedin.com/in/ieee-computer-society-uj-3bb5a3258',
    slides: 'https://present.bynoor.io/ai-swe-2026/',
    proof: {
      href: 'https://www.linkedin.com/posts/ieee-computer-society-uj-3bb5a3258_softverse-ieeecs-universityofjordan-activity-7529962150593880066-QUN3',
      en: 'Announcement by IEEE Computer Society UJ',
      ar: 'إعلان IEEE Computer Society في الجامعة الأردنية',
    },
    recap: {
      href: 'https://www.linkedin.com/posts/mohnoor94_ai-softwareengineering-jordantech-activity-7532113864289579010-Kx5u',
      en: 'My photos and recap on LinkedIn',
      ar: 'صور وملخّص على LinkedIn',
    },
  },
  // One session for computer and mechatronics engineering students, with both decks
  {
    event: 'University of Jordan',
    session: 'Cracking the Tech Job Market',
    date: '2024-05-30',
    when: { en: 'May 2024', ar: 'أيار 2024' },
    place: 'University of Jordan, Amman',
    placeAr: 'الجامعة الأردنية، عمّان',
    organizer: 'University of Jordan',
    organizerUrl: 'https://www.ju.edu.jo',
    slides: 'https://present.bynoor.io/market/',
    recap: {
      href: 'https://www.linkedin.com/posts/mohnoor94_what-a-blast-sharing-career-advice-with-the-activity-7202703442878836736-M2D5',
      en: 'My photos and recap on LinkedIn',
      ar: 'صور وملخّص على LinkedIn',
    },
  },
  {
    event: 'University of Jordan',
    session: 'Cracking the Tech Job Interview',
    date: '2024-05-30',
    when: { en: 'May 2024', ar: 'أيار 2024' },
    place: 'University of Jordan, Amman',
    placeAr: 'الجامعة الأردنية، عمّان',
    organizer: 'University of Jordan',
    organizerUrl: 'https://www.ju.edu.jo',
    slides: 'https://present.bynoor.io/interview/',
    // The talk's share card. The photo of this session shows the other deck
    image: 'https://present.bynoor.io/og/interview.png',
    recap: {
      href: 'https://www.linkedin.com/posts/mohnoor94_what-a-blast-sharing-career-advice-with-the-activity-7202703442878836736-M2D5',
      en: 'My photos and recap on LinkedIn',
      ar: 'صور وملخّص على LinkedIn',
    },
  },
  {
    event: 'Technology Career Path by Next Step',
    session: 'Cracking the Tech Job Market',
    date: '2022-11-06',
    when: { en: 'November 2022', ar: 'تشرين الثاني 2022' },
    place: 'Seed Hub, Amman',
    placeAr: 'Seed Hub، عمّان',
    organizer: 'Next Step (بادر و ساهم)',
    organizerUrl: 'https://baderjo.org/',
    slides: 'https://present.bynoor.io/market/',
    // The talk's share card, until there is a photo
    image: 'https://present.bynoor.io/og/market.png',
    recap: {
      href: 'https://www.linkedin.com/posts/mohnoor94_tech-job-students-activity-6996846556133883906-FmuY',
      en: 'My photos and recap on LinkedIn',
      ar: 'صور وملخّص على LinkedIn',
    },
  },
  {
    event: 'Tech Day 4',
    session: 'Cracking the Tech Job Interview',
    date: '2022-10',
    when: { en: 'October 2022', ar: 'تشرين الأول 2022' },
    place: 'University of Jordan, Amman',
    placeAr: 'الجامعة الأردنية، عمّان',
    organizer: 'University of Jordan',
    organizerUrl: 'https://www.ju.edu.jo',
    slides: 'https://present.bynoor.io/interview/',
    // The talk's share card, until there is a photo
    image: 'https://present.bynoor.io/og/interview.png',
    recap: {
      href: 'https://www.linkedin.com/posts/mohnoor94_tech-job-students-activity-6996846556133883906-FmuY',
      en: 'My photos and recap on LinkedIn',
      ar: 'صور وملخّص على LinkedIn',
    },
  },
  {
    event: 'TEDxYouth@Amman',
    session: '14 new discoveries in math',
    date: '2011-11-19',
    when: { en: 'November 2011', ar: 'تشرين الثاني 2011' },
    place: 'Amman, Jordan',
    placeAr: 'عمّان، الأردن',
    organizer: 'TEDxYouth@Amman',
    organizerUrl: 'https://www.ted.com/about/programs-initiatives/tedx-program',
    // A frame of the talk, from its video
    image: 'https://i.ytimg.com/vi/r1UMTUTHRE4/sddefault.jpg',
    proof: {
      href: 'https://www.youtube.com/watch?v=r1UMTUTHRE4',
      en: 'Watch the talk on the TEDxYouth channel',
      ar: 'شاهد الحديث على قناة TEDxYouth',
    },
  },
];

/** The same few facts on every page about Noor. The homepage adds the rest. */
export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Mohammad Noor Abu Khlaif',
  givenName: 'Mohammad Noor',
  familyName: 'Abu Khlaif',
  alternateName: [
    'محمد نور أبو خليف',
    'Noor Abu Khlaif',
    'Mohammad Noor AbuKhleif',
    'Mohammad Noor Abu Khleif',
    'Noor AbuKhleif',
    'Code with Noor',
    'mohnoor94',
    'bynoor.io',
    '@bynoor.io',
  ],
  url: 'https://bynoor.io/',
  image: {
    '@type': 'ImageObject',
    '@id': 'https://bynoor.io/#portrait',
    url: 'https://bynoor.io/profile-pic.webp',
    contentUrl: 'https://bynoor.io/profile-pic.webp',
    width: 400,
    height: 400,
    caption: 'Mohammad Noor Abu Khlaif',
  },
  jobTitle: 'Software Development Engineer III, Tech Speaker & Workshop Trainer',
  description:
    'Software engineer (SDE III) at Expedia Group, formerly at Amazon, and a bilingual Arabic and English speaker on AI, software engineering and tech careers, based in Amman, Jordan. Expedia Group’s first GitHub Copilot Champion (2024) and first AI Champion (2026). Teaches programming in Arabic on YouTube as Code with Noor.',
  worksFor: { '@type': 'Organization', name: 'Expedia Group', url: 'https://www.expediagroup.com' },
  address: { '@type': 'PostalAddress', addressLocality: 'Amman', addressCountry: 'JO' },
  knowsLanguage: ['ar', 'en'],
  sameAs: [
    'https://www.linkedin.com/in/mohnoor94',
    'https://www.instagram.com/bynoor.io',
    'https://present.bynoor.io',
    YOUTUBE_URL,
    'https://github.com/mohnoor94',
    'https://x.com/mohnoor94',
    'https://stackoverflow.com/users/2847543/mohammad-noor',
  ],
  contactPoint: [
    contact('Speaking, workshop and training inquiries', 'https://bynoor.io/speaking/', { email: 'hi@bynoor.io' }),
    contact('LinkedIn profile', 'https://www.linkedin.com/in/mohnoor94'),
    contact('Professional Instagram (@bynoor.io)', 'https://www.instagram.com/bynoor.io'),
  ],
  // No `offers`: nobody has said what a ticket cost. Photos from a talk are
  // added by withEventPhotos() in talk-photos.js
  performerIn: appearances.map(({ event, session, date, place, organizer, organizerUrl, image, proof, slides }) => {
    const slug = slides && new URL(slides).pathname.replaceAll('/', '');
    return {
      '@type': 'Event',
      ...(slug && { '@id': `https://bynoor.io/speaking/#event-${slug}` }),
      name: event,
      description: `Talk: ${session}`,
      startDate: date,
      endDate: date,
      eventStatus: 'https://schema.org/EventScheduled',
      ...(image && { image }),
      location: { '@type': 'Place', name: place, address: { '@type': 'PostalAddress', addressLocality: 'Amman', addressCountry: 'JO' } },
      organizer: { '@type': 'Organization', name: organizer, ...(organizerUrl && { url: organizerUrl }) },
      performer: { '@type': 'Person', '@id': PERSON_ID, name: 'Mohammad Noor Abu Khlaif', url: 'https://bynoor.io/' },
      ...(slides && { workFeatured: { '@id': `${slides}#talk` } }),
      url: proof?.href ?? slides,
    };
  }),
};

/** Everything else the homepage says about him */
export const fullPerson = {
  ...person,
  mainEntityOfPage: 'https://bynoor.io/',
  email: 'mailto:hi@bynoor.io',
  nationality: { '@type': 'Country', name: 'Jordan' },
  knowsAbout: [
    'Generative AI', 'Large Language Models', 'AI Agents', 'Model Context Protocol (MCP)', 'Agent Skills',
    'AI-Augmented Software Engineering', 'AI Developer Platforms', 'Enterprise AI Adoption', 'AI Developer Productivity',
    'Software Engineering', 'Platform Engineering', 'SDK Platform Design', 'API Design', 'Automated Framework Migrations',
    'Java', 'Kotlin', 'Python', 'TypeScript', 'Spring Boot', 'GraphQL', 'gRPC', 'AWS',
    'Engineering Leadership', 'Technical Interview Preparation', 'Software Engineering Careers',
    'Programming Education', 'Arabic Tech Education', 'Public Speaking',
  ],
  hasOccupation: [
    {
      '@type': 'Occupation',
      name: 'Software Development Engineer III, Edge & API Platform',
      description: 'Builds AI-powered infrastructure and core platforms at Expedia Group. Created The Wizard, an internal AI developer platform.',
      occupationLocation: { '@type': 'City', name: 'Amman, Jordan' },
    },
    {
      '@type': 'Occupation',
      name: 'Tech Speaker, Workshop Trainer & Educator',
      description: 'Talks and hands-on workshops in Arabic and English for students, universities, tech communities, conferences, and engineering teams.',
      occupationLocation: { '@type': 'City', name: 'Amman, Jordan' },
    },
  ],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'University of Jordan', url: 'https://www.ju.edu.jo' },
    { '@type': 'Organization', name: 'Amazon' },
    { '@type': 'Organization', name: 'Wiley (Atypon)' },
    { '@type': 'Organization', name: 'Samsung Electronics' },
  ],
  award: [
    "Expedia Group's First AI Champion (2026)",
    "Expedia Group's First GitHub Copilot Champion (2024)",
    'Engineering Productivity MVP, Expedia Group (2024)',
  ],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'B.Sc. Computer Engineering',
      credentialCategory: 'degree',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'University of Jordan', url: 'https://www.ju.edu.jo' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Certificate in Computer and Data Science',
      credentialCategory: 'certificate',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'MIT (ReACT Hub)', url: 'https://www.mit.edu' },
    },
  ],
};
