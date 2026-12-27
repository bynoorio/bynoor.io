import { getImage } from 'astro:assets';
import { talkPhoto } from './talk-photos.js';

const pressFiles = import.meta.glob('../assets/press/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

/**
 * Resolves press kit photos for preview and direct download.
 *
 * Talk photos reuse the exact cached images generated for /speaking/ so they
 * add zero bytes to dist/. Future portraits placed in src/assets/press/ are
 * automatically processed here when referenced from src/data/press.js.
 */
export async function resolvePressPhotos(items) {
  return Promise.all(
    items.map(async (item) => {
      const { source } = item;

      if (source.type === 'talk') {
        const photo = await talkPhoto(source.file, { large: true });
        return {
          ...item,
          previewSrc: photo.src,
          previewSrcset: photo.srcset,
          downloadSrc: photo.src,
          width: photo.width,
          height: photo.height,
          format: 'JPG',
        };
      }

      if (source.type === 'press') {
        const src = pressFiles[`../assets/press/${source.file}`];
        if (!src) throw new Error(`No press photo named ${source.file}`);
        const width = source.width ?? 1600;
        const avifWidths = [...new Set([Math.min(600, width), Math.min(1200, width)])];
        const jpeg = await getImage({ src, format: 'jpg', width, quality: width > 1000 ? 70 : 82 });
        const avif = await getImage({ src, format: 'avif', width: avifWidths.at(-1), widths: avifWidths });
        return {
          ...item,
          previewSrc: jpeg.src,
          previewSrcset: avif.srcSet.attribute,
          downloadSrc: jpeg.src,
          width: jpeg.attributes.width,
          height: jpeg.attributes.height,
          format: 'JPG',
        };
      }

      if (source.type === 'public') {
        return {
          ...item,
          previewSrc: source.path,
          previewSrcset: null,
          downloadSrc: source.path,
          width: source.width,
          height: source.height,
          format: source.path.endsWith('.png') ? 'PNG' : 'JPG',
        };
      }

      throw new Error(`Unsupported press photo source type: ${source.type}`);
    })
  );
}
