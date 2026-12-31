import { photoSchema } from './talk-photos.js';
import { PERSON_ID, person } from '../data/identity.js';
import { articles, articleUrl, WRITING_BASE, WRITING_UPDATED } from '../data/writing.js';

const HOME = 'https://bynoor.io/';
const authorRef = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: person.name,
  url: person.url,
};

/**
 * Structured data for /writing/ index page.
 */
export function writingIndexSchemas() {
  const items = [
    ...articles.map((article) => ({
      '@type': article.type,
      '@id': `${articleUrl(article.slug)}#article`,
      headline: article.title,
      url: articleUrl(article.slug),
      datePublished: article.datePublished,
      description: article.description,
      author: authorRef,
    })),
    {
      '@type': 'TechArticle',
      '@id': `${HOME}technical-interview-preparation-kit/#article`,
      headline: 'Technical Interview Preparation Kit',
      url: `${HOME}technical-interview-preparation-kit/`,
      description:
        'Free coding interview cheat sheets by Mohammad Noor Abu Khlaif: 7 steps to solve a problem, sorting, searching, trees, graphs, bit manipulation and SOLID.',
      author: authorRef,
    },
  ];

  return [
    {
      '@type': 'CollectionPage',
      '@id': `${WRITING_BASE}#collection`,
      url: WRITING_BASE,
      name: 'Writing & Guides | Mohammad Noor Abu Khlaif',
      description:
        'Guides and essays by Mohammad Noor Abu Khlaif on building with AI, reviewing AI-written code, and starting a software career.',
      inLanguage: 'en',
      dateModified: `${WRITING_UPDATED}T00:00:00+00:00`,
      isPartOf: { '@type': 'WebSite', '@id': `${HOME}#website`, url: HOME, name: 'bynoor.io' },
      author: authorRef,
      breadcrumb: { '@id': `${WRITING_BASE}#breadcrumb` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: items.length,
        itemListElement: items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item,
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${WRITING_BASE}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'bynoor.io', item: HOME },
        { '@type': 'ListItem', position: 2, name: 'Writing', item: WRITING_BASE },
      ],
    },
  ].map((schema) => ({ '@context': 'https://schema.org', ...schema }));
}

/**
 * Structured data for an individual article under /writing/<slug>/.
 */
export function articleSchemas(article, { photo, wordCount }) {
  const url = articleUrl(article.slug);
  const ogImageUrl = new URL(`/og/${article.card}.jpg`, HOME).href;
  const heroSchema = photoSchema(photo, article.heroPhotoCaption, article.heroPhotoAlt);

  return [
    {
      '@type': article.type,
      '@id': `${url}#article`,
      headline: article.title,
      alternativeHeadline: article.question,
      abstract: article.answer,
      description: article.description,
      url,
      inLanguage: 'en',
      datePublished: article.datePublished,
      dateModified: WRITING_UPDATED,
      author: authorRef,
      publisher: authorRef,
      image: [ogImageUrl, heroSchema],
      about: article.about,
      ...(wordCount && { wordCount }),
      isPartOf: { '@type': 'CollectionPage', '@id': `${WRITING_BASE}#collection`, url: WRITING_BASE },
      ...(article.talkUrl && {
        isBasedOn: (article.relatedTalks ?? [{ url: article.talkUrl, event: article.talkEvent }]).map((talk) => ({
          '@type': 'PresentationDigitalDocument',
          '@id': `${talk.url}#talk`,
          name: article.title,
          url: talk.url,
        })),
      }),
      ...(article.project && {
        mentions: {
          '@type': 'SoftwareSourceCode',
          name: 'HTU Partner Finder',
          codeRepository: article.project.repo,
          url: article.project.demo,
          programmingLanguage: ['HTML', 'CSS', 'JavaScript'],
          author: authorRef,
        },
      }),
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.essay-hero__title', '.essay-short'],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'bynoor.io', item: HOME },
        { '@type': 'ListItem', position: 2, name: 'Writing', item: WRITING_BASE },
        { '@type': 'ListItem', position: 3, name: article.shortTitle, item: url },
      ],
    },
  ].map((schema) => ({ '@context': 'https://schema.org', ...schema }));
}
