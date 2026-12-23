import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');

async function optimizeProfilePic() {
  const inputPath = path.join(publicDir, 'profile-pic.png');
  const webpOutput = path.join(publicDir, 'profile-pic.webp');
  const pngOutput = path.join(publicDir, 'profile-pic.png');

  console.log('Optimizing profile picture...');

  // Convert to WebP (target under 200KB)
  await sharp(inputPath)
    .resize(400, 400, { fit: 'cover' })
    .webp({ quality: 80 })
    .toFile(webpOutput);

  const webpSize = fs.statSync(webpOutput).size;
  console.log(`  WebP: ${(webpSize / 1024).toFixed(1)}KB`);

  // Optimize PNG (target under 200KB)
  const optimizedPng = await sharp(inputPath)
    .resize(400, 400, { fit: 'cover' })
    .png({ quality: 80, compressionLevel: 9 })
    .toBuffer();

  fs.writeFileSync(pngOutput, optimizedPng);
  const pngSize = fs.statSync(pngOutput).size;
  console.log(`  PNG: ${(pngSize / 1024).toFixed(1)}KB`);

  if (webpSize > 200 * 1024) {
    console.warn('  ⚠️  WebP exceeds 200KB, reducing quality...');
    await sharp(inputPath)
      .resize(400, 400, { fit: 'cover' })
      .webp({ quality: 60 })
      .toFile(webpOutput);
    console.log(`  WebP (reduced): ${(fs.statSync(webpOutput).size / 1024).toFixed(1)}KB`);
  }

  if (pngSize > 200 * 1024) {
    console.warn('  ⚠️  PNG exceeds 200KB, reducing quality...');
    const reducedPng = await sharp(inputPath)
      .resize(350, 350, { fit: 'cover' })
      .png({ quality: 70, compressionLevel: 9 })
      .toBuffer();
    fs.writeFileSync(pngOutput, reducedPng);
    console.log(`  PNG (reduced): ${(fs.statSync(pngOutput).size / 1024).toFixed(1)}KB`);
  }

  // Also update the root profile-pic.png
  fs.copyFileSync(pngOutput, path.join(projectRoot, 'profile-pic.png'));
  console.log('  ✓ Profile picture optimized');
}

async function main() {
  try {
    await optimizeProfilePic();

    // Final size check
    console.log('\n--- Final file sizes ---');
    const files = ['profile-pic.png', 'profile-pic.webp'];
    for (const file of files) {
      const filePath = path.join(publicDir, file);
      if (fs.existsSync(filePath)) {
        const size = fs.statSync(filePath).size;
        const status = size <= 200 * 1024 ? '✓' : '✗';
        console.log(`  ${status} ${file}: ${(size / 1024).toFixed(1)}KB`);
      }
    }
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

main();
