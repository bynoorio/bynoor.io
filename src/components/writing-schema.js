import { photoSchema } from './talk-photos.js';
import { PERSON_ID, person } from '../data/identity.js';
import { articles, articleUrl, talkUrl, WRITING_BASE, WRITING_UPDATED } from '../data/writing.js';

const HOME = 'https://bynoor.io/';
const authorRef = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: person.name,
  url: person.url,
  jobTitle: 'Software Development Engineer III',
  worksFor: { '@type': 'Organization', name: 'Expedia Group' },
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
      name: 'Writing: Guides on Building with AI, by Mohammad Noor Abu Khlaif',
      description:
        'Guides and essays by Mohammad Noor Abu Khlaif on building with AI, reviewing AI-written code, and starting a software career, told like his talks.',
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
      about: article.about.map((name) => ({ '@type': 'Thing', name })),
      audience: { '@type': 'Audience', audienceType: article.audience },
      isAccessibleForFree: true,
      mainEntityOfPage: url,
      ...(wordCount && { wordCount }),
      isPartOf: { '@type': 'CollectionPage', '@id': `${WRITING_BASE}#collection`, url: WRITING_BASE },
      isBasedOn: article.talks.map(({ slug, title }) => ({
        '@type': 'PresentationDigitalDocument',
        '@id': `${talkUrl(slug)}#talk`,
        name: title ?? article.title,
        url: talkUrl(slug),
      })),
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
    // The same questions and answers that close the page, word for word
    {
      '@type': 'FAQPage',
      '@id': `${url}#questions`,
      isPartOf: { '@id': `${url}#article` },
      mainEntity: article.faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ].map((schema) => ({ '@context': 'https://schema.org', ...schema }));
}
