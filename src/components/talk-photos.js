import { getImage } from 'astro:assets';
import { appearances } from '../data/identity.js';
import { publishedTalks } from '../data/speaking.js';

const files = import.meta.glob('../assets/talks/*.jpg', { eager: true, import: 'default' });

/**
 * A photo from src/assets/talks, ready for the page and for search engines. The
 * one JPEG is the <img>, the schema and the sitemap entry, so they all name the
 * same image. Browsers get the smaller AVIFs, as many `widths` as the slot needs.
 */
export async function talkPhoto(file, { large = false, widths = large ? [800, 1200] : [400, 800] } = {}) {
  const src = files[`../assets/talks/${file}`];
  if (!src) throw new Error(`No talk photo named ${file}`);
  const width = large ? 1200 : 800;
  const jpeg = await getImage({ src, format: 'jpg', width });
  const avif = await getImage({ src, format: 'avif', width, widths });
  return {
    src: jpeg.src,
    srcset: avif.srcSet.attribute,
    url: new URL(jpeg.src, import.meta.env.SITE).href,
    width: jpeg.attributes.width,
    height: jpeg.attributes.height,
  };
}

export const photoSchema = ({ url, width, height }, caption, description) => ({
  '@type': 'ImageObject',
  url,
  contentUrl: url,
  width,
  height,
  caption,
  description,
  about: { '@id': 'https://bynoor.io/#person' },
});

const given = (url) => appearances.filter(({ slides }) => slides === url);

/** publishedTalks, with the photos built, what the organizer or Noor posted, and the earlier times it was given */
export const talkCards = (talks) => Promise.all(talks.map(async (talk) => ({
  ...talk,
  posts: given(talk.url).slice(0, 1).flatMap(({ proof, recap }) => [proof, recap]).filter(Boolean),
  earlier: given(talk.url).slice(1),
  photos: await Promise.all((talk.photos ?? []).map(async ({ file, alt }, i) => ({ alt, photo: await talkPhoto(file, { large: i === 0 }) }))),
})));

/** `person` or `fullPerson`, with the photos of each talk on the event they were taken at, the newest one */
export const withEventPhotos = async (someone) => {
  const talks = await talkCards(publishedTalks);
  return {
    ...someone,
    performerIn: someone.performerIn.map((event, i) => {
      const { slides } = appearances[i];
      const photos = given(slides)[0] === appearances[i] ? talks.find(({ url }) => url === slides)?.photos ?? [] : [];
      return photos.length > 0 ? { ...event, image: photos.map(({ photo }) => photo.url) } : event;
    }),
  };
};
