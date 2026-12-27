/**
 * Data for /press/, the bilingual speaker kit shared with event organizers.
 *
 * Canonical links come from speaking.js and identity.js so updates there carry
 * through automatically. Add higher-resolution headshots to src/assets/press/
 * and reference them here with `source: { type: 'press', file }`.
 */
import {
  CAL_BASE,
  EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  PRESENT_URL,
  RESUME_HREF,
  UPDATED,
} from './speaking.js';
import { YOUTUBE_URL } from './identity.js';

export const PRESS_URL = 'https://bynoor.io/press/';
export { CAL_BASE, EMAIL, INSTAGRAM_URL, LINKEDIN_URL, PRESENT_URL, RESUME_HREF, UPDATED, YOUTUBE_URL };

export const pressPhotos = [
  {
    id: 'portrait-color',
    source: { type: 'press', file: 'mohammad-noor-portrait.jpg' },
    downloadName: 'mohammad-noor-portrait.jpg',
    title: 'Color portrait',
    ratio: '4:5',
    bestFor: 'Speaker announcements, Instagram posts & stories, event pages',
    alt: 'Outdoor color portrait of Mohammad Noor Abu Khlaif smiling in a black jacket and glasses.',
  },
  {
    id: 'headshot-studio',
    source: { type: 'press', file: 'mohammad-noor-studio-headshot.jpg', width: 816 },
    downloadName: 'mohammad-noor-studio-headshot.jpg',
    title: 'Studio headshot (color)',
    ratio: '1:1',
    bestFor: 'Podcast covers, Instagram posts, LinkedIn speaker cards',
    alt: 'Indoor color headshot of Mohammad Noor Abu Khlaif smiling in a black shirt with a lapel microphone.',
  },
  {
    id: 'headshot-circle',
    source: { type: 'public', path: '/press/mohammad-noor-headshot-circle.png', width: 1024, height: 1024 },
    downloadName: 'mohammad-noor-headshot-circle.png',
    title: 'Circular headshot',
    ratio: '1:1',
    bestFor: 'Speaker lineups, podcast covers, avatars & badges',
    alt: 'Black-and-white circular headshot of Mohammad Noor Abu Khlaif smiling.',
    framed: true,
  },
  {
    id: 'headshot-cutout',
    source: { type: 'public', path: '/press/mohammad-noor-headshot-cutout.png', width: 1024, height: 1024 },
    downloadName: 'mohammad-noor-headshot-cutout.png',
    title: 'Transparent cutout',
    ratio: '1:1',
    bestFor: 'Custom poster backgrounds in Canva or Figma (transparent PNG)',
    alt: 'Black-and-white transparent cutout portrait of Mohammad Noor Abu Khlaif smiling.',
    framed: true,
    transparent: true,
  },
  {
    id: 'stage-square',
    source: { type: 'talk', file: 'mohammad-noor-hi-im-noor-ieee-softverse-2026.jpg' },
    downloadName: 'mohammad-noor-stage-square.jpg',
    title: 'On stage (square)',
    ratio: '1:1',
    bestFor: 'Instagram & LinkedIn announcements, any talk topic',
    alt: 'Mohammad Noor Abu Khlaif walking on stage with a microphone in front of a slide that says Hi, I am Noor.',
  },
  {
    id: 'stage-mic',
    source: { type: 'talk', file: 'mohammad-noor-ai-writes-code-university-of-jordan-2026.jpg' },
    downloadName: 'mohammad-noor-on-stage.jpg',
    title: 'On stage (landscape)',
    ratio: '3:2',
    bestFor: 'Wide banners, LinkedIn headers, conference schedules',
    alt: 'Mohammad Noor Abu Khlaif speaking with a microphone on stage at the University of Jordan.',
  },
];

export const pressBios = {
  en: [
    {
      id: 'one-liner',
      label: 'One-liner',
      hint: 'Posters and speaker cards',
      paragraphs: [
        'Mohammad Noor Abu Khlaif is a Senior Software Engineer and the first AI Champion at Expedia Group. He has trained hundreds of engineers in AI-assisted development and teaches programming on Code with Noor.',
      ],
    },
    {
      id: 'short',
      label: 'Short bio',
      hint: 'Event pages, Instagram and LinkedIn posts',
      paragraphs: [
        'Mohammad Noor Abu Khlaif helps engineers use AI well, without losing the fundamentals. He is a Senior Software Engineer and the first AI Champion at Expedia Group, where he created The Wizard, an AI platform that cut major Java upgrades from weeks to hours, and has trained hundreds of engineers in AI-assisted development. Previously at Amazon, he also teaches programming in Arabic to more than 18,000 subscribers on Code with Noor.',
      ],
    },
    {
      id: 'full',
      label: 'Full bio',
      hint: 'Conference programs and podcasts',
      paragraphs: [
        'Mohammad Noor Abu Khlaif is a Senior Software Engineer at Expedia Group and a speaker on AI, software engineering and tech careers. He created The Wizard, an internal AI platform that cut major Java upgrades from weeks to hours, and has trained hundreds of engineers in AI-assisted development. In 2026 he was named Expedia Group’s first AI Champion. He previously worked at Amazon and Wiley.',
        'Teaching came first. Noor began in 2013 as a volunteer at the University of Jordan, where he studied Computer Engineering, teaching groups of about 150 students. Today, more than 18,000 people subscribe to his Arabic YouTube channel, Code with Noor. Based in Amman, he gives talks and hands-on workshops in Arabic and English.',
      ],
    },
    {
      id: 'stage-intro',
      label: 'Stage intro',
      hint: 'For the host to read aloud',
      paragraphs: [
        'Our next speaker started teaching programming as a student volunteer in 2013, and never stopped. Today he is a Senior Software Engineer and the first AI Champion at Expedia Group and has trained hundreds of engineers in AI-assisted development. More than 18,000 people follow his channel, Code with Noor. Please welcome Mohammad Noor!',
      ],
    },
  ],
  ar: [
    {
      id: 'one-liner',
      label: 'سطر واحد',
      hint: 'للبوسترات وبطاقات المتحدثين',
      paragraphs: [
        'محمد نور أبو خليف مهندس برمجيات في Expedia Group وأول سفير للذكاء الاصطناعي فيها. درّب مئات المهندسين على البرمجة بمساعدة الذكاء الاصطناعي، ويشرح البرمجة بالعربية على قناته Code with Noor.',
      ],
    },
    {
      id: 'short',
      label: 'نبذة قصيرة',
      hint: 'لصفحات الفعاليات ومنشورات LinkedIn وإنستغرام',
      paragraphs: [
        'يساعد محمد نور أبو خليف المهندسين على الاستفادة من الذكاء الاصطناعي من دون أن ينسوا الأساسيات. هو مهندس برمجيات في Expedia Group وأول سفير للذكاء الاصطناعي فيها، ودرّب مئات المهندسين على البرمجة بمساعدة الذكاء الاصطناعي. ومن أعماله The Wizard، وهي أداة تنجز في ساعات تحديثات Java التي كانت تأخذ أسابيع. عمل سابقًا في Amazon، ويعلّم البرمجة بالعربية على قناته Code with Noor، ومعه فيها أكثر من 18 ألف مشترك.',
      ],
    },
    {
      id: 'full',
      label: 'نبذة كاملة',
      hint: 'لبرامج المؤتمرات والبودكاست',
      paragraphs: [
        'محمد نور أبو خليف مهندس برمجيات في Expedia Group، ويحب الحديث عن الذكاء الاصطناعي والبرمجة وبداية الطريق في عالم التقنية. من أعماله The Wizard، وهي أداة ذكاء اصطناعي يستخدمها زملاؤه في الشركة، وتنجز في ساعات تحديثات Java التي كانت تأخذ أسابيع. درّب مئات المهندسين على البرمجة بمساعدة الذكاء الاصطناعي، واختارته الشركة عام 2026 ليكون أول سفير للذكاء الاصطناعي فيها. عمل سابقًا في Amazon وWiley.',
        'لكن الحكاية بدأت من التعليم. ففي عام 2013، تطوّع نور لتعليم البرمجة في الجامعة الأردنية، حيث درس هندسة الحاسوب، وكان يشرح لمجموعات من نحو 150 طالبًا. ولم يتوقف من يومها، فاليوم يتابع شرحه بالعربية أكثر من 18 ألف مشترك على قناته في يوتيوب Code with Noor. يعيش نور في عمّان، ويقدّم محاضرات وورشات عملية بالعربية والإنجليزية.',
      ],
    },
    {
      id: 'stage-intro',
      label: 'تقديم على المسرح',
      hint: 'يقرأه مقدّم الفعالية',
      paragraphs: [
        'ضيفنا التالي بدأ يعلّم البرمجة متطوعًا عام 2013 وهو طالب في الجامعة، ولم يتوقف من يومها! هو اليوم مهندس برمجيات في Expedia Group وأول سفير للذكاء الاصطناعي فيها، ودرّب مئات المهندسين على البرمجة بمساعدة الذكاء الاصطناعي. وعلى قناته Code with Noor، يتعلّم معه أكثر من 18 ألف مشترك. رحّبوا معنا بمحمد نور!',
      ],
    },
  ],
};

export const announcementDetails = [
  { id: 'name-en', label: 'Name (English)', value: 'Mohammad Noor Abu Khlaif' },
  { id: 'name-ar', label: 'Name (Arabic)', value: 'محمد نور أبو خليف', lang: 'ar', dir: 'rtl' },
  { id: 'title-en', label: 'Short title (English)', value: 'Senior Software Engineer & AI Champion at Expedia Group' },
  { id: 'title-ar', label: 'Short title (Arabic)', value: 'مهندس برمجيات وسفير الذكاء الاصطناعي في Expedia Group', lang: 'ar', dir: 'rtl' },
  { id: 'instagram', label: 'Instagram (add as a collaborator)', value: '@bynoor.io', href: INSTAGRAM_URL },
  { id: 'linkedin', label: 'LinkedIn (tag me)', value: 'linkedin.com/in/mohnoor94', href: LINKEDIN_URL },
];
