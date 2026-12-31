import { photoSchema, withEventPhotos } from './talk-photos.js';
import { fullPerson, person, YOUTUBE_URL } from '../data/identity.js';
import { CAL_BASE, INSTAGRAM_URL, LINKEDIN_URL, PRESENT_URL, UPDATED } from '../data/speaking.js';

const HOME = 'https://bynoor.io/';
const noor = { '@id': person['@id'] };

/**
 * What search engines and AI assistants read about a speaking page. Built from
 * the words on the page, in its language, so the two can never disagree. The
 * parts point at each other by @id.
 */
export async function speakingSchemas(page, { talks, photo, other }) {
  const { url, lang } = page;
  const image = photoSchema(photo, page.photo.caption, page.photo.alt);

  return [
    {
      '@type': 'ProfilePage',
      '@id': `${url}#profile`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: lang,
      dateModified: `${UPDATED}T00:00:00+00:00`,
      isPartOf: { '@type': 'WebSite', '@id': `${HOME}#website`, url: HOME, name: 'bynoor.io' },
      // The English page is the original
      [lang === 'en' ? 'workTranslation' : 'translationOfWork']: { '@type': 'ProfilePage', '@id': `${other.url}#profile`, url: other.url, inLanguage: other.lang },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      primaryImageOfPage: image,
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#speaking-heading', '.speaking__lede', '[data-bio]'] },
      significantLink: [LINKEDIN_URL, INSTAGRAM_URL, PRESENT_URL, CAL_BASE, `${HOME}connect/`, other.url, YOUTUBE_URL],
      mainEntity: {
        ...(await withEventPhotos(person)),
        homeLocation: fullPerson.homeLocation,
        knowsAbout: fullPerson.knowsAbout,
        hasOccupation: fullPerson.hasOccupation,
        alumniOf: fullPerson.alumniOf,
      },
    },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.service.name,
      serviceType: page.service.types,
      description: page.service.description,
      url,
      image: photo.url,
      provider: noor,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: page.service.catalog,
        itemListElement: [...page.studentTopics, ...page.workshops, ...page.teamTopics].map(({ title, summary, audience }) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: title, description: summary, ...(audience && { audience: { '@type': 'Audience', audienceType: audience } }) },
        })),
      },
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: `${url}#invite`, availableLanguage: ['en', 'ar'] },
      audience: page.service.audiences.map((audienceType) => ({ '@type': 'Audience', audienceType })),
      areaServed: [
        { '@type': 'City', name: 'Amman' },
        ...['Jordan', 'United Arab Emirates', 'Saudi Arabia', 'Qatar'].map((name) => ({ '@type': 'Country', name })),
        ...['MENA & GCC', 'Europe', 'Worldwide (Virtual)'].map((name) => ({ '@type': 'Place', name })),
      ],
    },
    {
      '@type': 'ItemList',
      '@id': `${url}#talks`,
      name: page.service.talks,
      url: `${url}#spoken`,
      numberOfItems: talks.length,
      itemListElement: talks.map((talk, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'PresentationDigitalDocument',
          // The id the talk has on present.bynoor.io
          '@id': `${talk.url}#talk`,
          name: talk.title,
          url: talk.url,
          datePublished: talk.datePublished,
          inLanguage: 'en',
          description: talk.summary,
          abstract: `${talk.covers.join('. ')}.`,
          audience: { '@type': 'Audience', audienceType: talk.audience },
          author: noor,
          about: talk.about,
          ...(talk.photos.length > 0 && {
            image: talk.photos.map(({ photo, alt }) => photoSchema(photo, talk.photoCaption, alt)),
          }),
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: lang,
      isPartOf: { '@id': `${url}#profile` },
      mainEntity: page.faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'bynoor.io', item: HOME },
        { '@type': 'ListItem', position: 2, name: page.breadcrumb, item: url },
      ],
    },
  ].map((schema) => ({ '@context': 'https://schema.org', ...schema }));
}
