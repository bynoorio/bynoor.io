/**
 * The six AI sessions, in English for /speaking/ai/ and in Arabic for
 * /ar/speaking/. `covers` comes from the slides on present.bynoor.io and from
 * The Wizard's story on the homepage. `given` is only for a talk that happened.
 */
export const AI_URL = 'https://bynoor.io/speaking/ai/';
export const ARABIC_URL = 'https://bynoor.io/ar/speaking/';

export const aiTalks = [
  {
    id: 'chatgpt-to-agents',
    en: {
      title: 'From ChatGPT to AI Agents',
      audience: 'Students and teams who are new to agents',
      summary: 'It starts with the chat window everyone knows and ends with an agent that fixes a bug and opens a pull request. No AI background needed.',
      covers: [
        'What changes when a model can use tools, not only answer',
        'Chatbots, agents and autonomous agents, and how they differ',
        'One bug, followed step by step to one pull request',
        'What to give an agent access to, and what to keep from it',
      ],
    },
    ar: {
      title: 'من ChatGPT إلى وكلاء الذكاء الاصطناعي',
      audience: 'للطلاب والفرق في بداية الطريق مع الـ AI Agents',
      summary: 'نبدأ من نافذة المحادثة التي يعرفها الجميع، ونصل إلى وكيل يصلح خطأً برمجيًا ويفتح Pull Request. لا تحتاج إلى خلفية في الذكاء الاصطناعي.',
    },
  },
  {
    id: 'ai-stack',
    en: {
      title: 'The Modern AI Stack: LLMs, MCP, Skills and Agents',
      audience: 'Developers, computer science students and technical leads',
      summary: 'Words everyone uses and few people explain. This talk builds them up one layer at a time, in plain language.',
      covers: [
        'LLMs: what they are good at, and why you still check the answer',
        'Model Context Protocol (MCP): how a model reaches your tools and data',
        'Skills and AGENTS.md: keeping a team’s rules where AI follows them every time',
        'Agents and autonomous agents: all the layers working on one task',
      ],
    },
    ar: {
      title: 'مكوّنات الذكاء الاصطناعي الحديث: LLMs وMCP وSkills وAgents',
      audience: 'للمطوّرين وطلاب علوم الحاسوب وقادة الفرق التقنية',
      summary: 'مصطلحات يستخدمها الجميع وقليلون يشرحونها. نبنيها طبقة فوق طبقة، بلغة بسيطة ومثال واحد متصل.',
    },
  },
  {
    id: 'ai-augmented-engineer',
    given: { url: 'https://present.bynoor.io/ai-swe-2026/', en: 'Given at IEEE SoftVerse, University of Jordan, November 2026', ar: 'قُدّمت في IEEE SoftVerse، الجامعة الأردنية، تشرين الثاني 2026' },
    en: {
      title: 'The AI-Augmented Software Engineer',
      audience: 'Computer science students and working engineers',
      summary: 'How to stay valuable when writing code becomes free: judgment, fundamentals, and proving that what AI wrote is right.',
      covers: [
        'Why reading code matters more when AI writes ten times as much of it',
        'Thinking before prompting, and working in small steps',
        'Proving the code works before you merge it, and owning every line',
        'The story of The Wizard, from a real production platform',
      ],
    },
    ar: {
      title: 'مهندس البرمجيات المعزَّز بالذكاء الاصطناعي',
      audience: 'لطلاب علوم الحاسوب والمهندسين العاملين',
      summary: 'كيف تبقى قيمتك عالية عندما تصبح كتابة الكود مجانية: الحكم الهندسي، والأساسيات، وإثبات أن ما كتبه الذكاء الاصطناعي صحيح.',
    },
  },
  {
    id: 'careers',
    en: {
      title: 'How AI Is Changing Software Engineering Careers',
      audience: 'Career days, graduates and early-career developers',
      summary: 'What companies expected from a junior engineer in 2017, what they expect now, and what to do about the difference.',
      covers: [
        'How the junior engineering bar moved from 2017 to 2026',
        'The foundation that did not change: one language, problem solving, databases and communication',
        'Bonus skills that became basics: Git, APIs and real projects',
        'Three new expectations: use AI on purpose, explain the result, prove it is right',
      ],
    },
    ar: {
      title: 'كيف يغيّر الذكاء الاصطناعي مستقبل مهندسي البرمجيات',
      audience: 'للأيام الوظيفية والخريجين والمطوّرين في بداية مسيرتهم',
      summary: 'ماذا كانت الشركات تتوقع من المهندس المبتدئ عام 2017، وماذا تتوقع اليوم، وكيف تستعد لهذا الفرق.',
    },
  },
  {
    id: 'ai-platforms',
    en: {
      title: 'Building Production AI Developer Platforms',
      audience: 'Conferences, engineering leaders and platform teams',
      summary: 'Lessons from creating The Wizard, an internal AI platform that turned major Java upgrades from weeks of work into hours.',
      covers: [
        'From a first prototype to a tool other engineers rely on',
        'Where a person stays in the loop, and what can run unattended',
        'Skills, MCP tools and hooks, and what each one is for',
        'Evals, build validation and honest reports, so people can trust the result',
      ],
    },
    ar: {
      title: 'بناء منصّات ذكاء اصطناعي للمطوّرين في بيئة الإنتاج',
      audience: 'للمؤتمرات وقادة الهندسة وفرق المنصّات',
      summary: 'دروس من بناء The Wizard، منصّة ذكاء اصطناعي داخلية حوّلت ترقيات Java الكبيرة من أسابيع عمل إلى ساعات.',
    },
  },
  {
    id: 'students-job-market',
    given: { url: 'https://present.bynoor.io/learn-right/', en: 'Given as “Are You Learning the Wrong Things?” with IEEE SIGHT at ASU, December 2026', ar: 'قُدّمت بعنوان “Are You Learning the Wrong Things?” مع IEEE SIGHT في جامعة العلوم التطبيقية، كانون الأول 2026' },
    en: {
      title: 'Preparing University Students for an AI-Driven Job Market',
      audience: 'Universities, IEEE student branches and student clubs',
      summary: 'Use AI like an engineer, and spend your study time on skills that matter. The room votes on ten habits: wrong thing, or right thing?',
      covers: [
        'Three basics university often skips: Git and pull requests, APIs, and one language learned deeply with SQL',
        'Why AI multiplies the habits you already have, good or bad',
        'A project that breaks on day one, and the right way to build it',
        'AI beyond code: learning faster, mock interviews and checking your own work',
      ],
    },
    ar: {
      title: 'تجهيز طلاب الجامعات لسوق عمل يقوده الذكاء الاصطناعي',
      audience: 'للجامعات وفروع IEEE الطلابية والأندية الطلابية',
      summary: 'استخدم الذكاء الاصطناعي كمهندس، واصرف وقت دراستك على مهارات مهمّة فعلًا. يصوّت الحضور على عشر عادات: صحيحة أم خاطئة؟',
    },
  },
];

export const aiFaqs = [
  {
    question: 'Do you give an introductory session on AI agents?',
    answer:
      'Yes. “From ChatGPT to AI Agents” is made for people who have used a chatbot and want to know what an agent is. It needs no AI background, and it can be given at a university or company in Amman, anywhere in Jordan, or online.',
  },
  {
    question: 'Can the talk be in Arabic?',
    answer:
      'Yes. Mohammad Noor is a native Arabic speaker and presents in Arabic, in English, or in a mix of both. The slides published so far are in English.',
  },
  {
    question: 'Can it be a hands-on workshop instead of a talk?',
    answer:
      'Yes. “Practical AI for Everyday Work” is for students and mixed teams, and its basic version needs no programming. “AI-Assisted Development on Your Own Codebase” is for software teams, and uses GitHub Copilot, Claude, Codex and Cursor on the team’s real repositories.',
  },
  {
    question: 'What is his experience with AI in real companies?',
    answer:
      'He is a Software Development Engineer III at Expedia Group, where he created The Wizard, an internal AI developer platform that turned major Java upgrades from weeks of work into hours. He was named Expedia Group’s first GitHub Copilot Champion (2024) and first AI Champion (2026), and has trained hundreds of engineers on AI-assisted development.',
  },
  {
    question: 'What should an organizer send?',
    answer:
      'The date, the place, who will attend and how many, the language, and the topic if you have one, to hi@bynoor.io. Or book a free 30-minute call at https://cal.com/mohammad-noor and choose the topic together.',
  },
];

export const arabicPage = {
  title: 'متحدث عن الذكاء الاصطناعي في الأردن | محمد نور أبو خليف',
  description:
    'محمد نور أبو خليف، مهندس برمجيات في Expedia Group ومتحدث عن الذكاء الاصطناعي والبرمجة في عمّان. محاضرات وورشات عملية للجامعات والشركات بالعربية والإنجليزية.',
  heading: 'متحدث عن الذكاء الاصطناعي والبرمجة في الأردن',
  lede: 'محاضرات وورشات عملية للجامعات والفعاليات الطلابية والمؤتمرات والشركات، تشرح المواضيع المعقّدة بلغة بسيطة.',
  where: 'عمّان، الأردن. بالعربية أو الإنجليزية، حضوريًا أو عن بُعد',
  photo: {
    alt: 'محمد نور أبو خليف على المسرح يحمل ميكروفونًا، وخلفه شريحة بعنوان «Frameworks get old.»',
    caption: 'محمد نور أبو خليف متحدثًا في IEEE SoftVerse، الجامعة الأردنية، عمّان، تشرين الثاني 2026',
  },
  about: [
    'محمد نور أبو خليف مهندس برمجيات (SDE III) في Expedia Group، وعمل سابقًا في Amazon وWiley (Atypon). بنى The Wizard، وهي منصّة ذكاء اصطناعي داخلية تساعد المهندسين على إنهاء ترقيات Java الكبيرة في ساعات بدل أسابيع.',
    'هو أول GitHub Copilot Champion (2024) وأول AI Champion (2026) في Expedia Group، ودرّب مئات المهندسين على البرمجة بمساعدة الذكاء الاصطناعي. تخرّج في هندسة الحاسوب من الجامعة الأردنية، ويعلّم البرمجة بالعربية منذ 2013، وعلى قناته Code with Noor في يوتيوب 18.7 ألف مشترك.',
  ],
  workshops: [
    { title: 'الذكاء الاصطناعي العملي في الدراسة والعمل', text: 'استخدام أدوات الذكاء الاصطناعي في التعلّم والتخطيط والكتابة والبرمجة، والتحقق مما تعطيك إياه. النسخة الأساسية لا تحتاج إلى برمجة.' },
    { title: 'البرمجة بمساعدة الذكاء الاصطناعي على مشاريع فريقك', text: 'GitHub Copilot وClaude وCodex وCursor على مستودعات الفريق الحقيقية، مع المراجعات والاختبارات التي تحافظ على الجودة.' },
    { title: 'البرمجة للمبتدئين', text: 'بايثون أو سي++ أو جافا، من أول سطر حتى مشروع صغير يعمل.' },
    { title: 'Git وGitHub والعمل ضمن فريق', text: 'الفروع وطلبات الدمج ومراجعة الكود، بالتطبيق على مشروع مشترك.' },
    { title: 'التحضير للمقابلات التقنية', text: 'حل المسائل بصوت عالٍ، ومراجعة السيرة الذاتية، ومقابلات تجريبية مع مهندس أجرى مقابلات في Amazon.' },
  ],
  faqs: [
    {
      question: 'هل يقدّم محمد نور محاضرات عن الذكاء الاصطناعي في الجامعات الأردنية؟',
      answer: 'نعم. تحدّث في الجامعة الأردنية ضمن IEEE SoftVerse في تشرين الثاني 2026، ومع IEEE SIGHT في جامعة العلوم التطبيقية في كانون الأول 2026، وهو متاح للجامعات والفروع الطلابية في جميع محافظات الأردن.',
    },
    {
      question: 'هل يمكن أن تكون المحاضرة بالعربية؟',
      answer: 'نعم. العربية لغته الأم، ويقدّم بالعربية أو بالإنجليزية أو بمزيج منهما بحسب الحضور. الشرائح المنشورة حتى الآن بالإنجليزية.',
    },
    {
      question: 'هل يحتاج الحضور إلى خلفية في البرمجة أو الذكاء الاصطناعي؟',
      answer: 'لا، في محاضرة «من ChatGPT إلى وكلاء الذكاء الاصطناعي» وفي النسخة الأساسية من ورشة الذكاء الاصطناعي العملي. أما بقية المواضيع فتفيد أكثر من لديه أساس في البرمجة.',
    },
    {
      question: 'كيف أدعوه إلى فعالية؟',
      answer: 'أرسل موعد الفعالية ومكانها وعدد الحضور واللغة والموضوع إن وُجد إلى hi@bynoor.io، أو احجز مكالمة مجانية مدتها 30 دقيقة عبر https://cal.com/mohammad-noor.',
    },
  ],
};
