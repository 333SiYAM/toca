import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

async function generateIcons() {
  const svgPath = path.resolve(rootDir, 'public', 'icon.svg');
  const svgBuffer = fs.readFileSync(svgPath);

  const resDir = path.resolve(rootDir, 'android', 'app', 'src', 'main', 'res');

  const densities = [
    { dir: 'mipmap-mdpi', iconSize: 48, fgSize: 108 },
    { dir: 'mipmap-hdpi', iconSize: 72, fgSize: 162 },
    { dir: 'mipmap-xhdpi', iconSize: 96, fgSize: 216 },
    { dir: 'mipmap-xxhdpi', iconSize: 144, fgSize: 324 },
    { dir: 'mipmap-xxxhdpi', iconSize: 192, fgSize: 432 },
  ];

  // Circle mask for round icon
  const createCircleMask = (size) => Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="#fff"/></svg>`
  );

  for (const { dir, iconSize, fgSize } of densities) {
    const targetDir = path.join(resDir, dir);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // 1. Standard square/rounded app icon
    await sharp(svgBuffer)
      .resize(iconSize, iconSize)
      .png()
      .toFile(path.join(targetDir, 'ic_launcher.png'));
    console.log(`Generated ${dir}/ic_launcher.png (${iconSize}x${iconSize})`);

    // 2. Round app icon
    const roundIconBuffer = await sharp(svgBuffer)
      .resize(iconSize, iconSize)
      .png()
      .toBuffer();

    await sharp(roundIconBuffer)
      .composite([{
        input: createCircleMask(iconSize),
        blend: 'dest-in'
      }])
      .png()
      .toFile(path.join(targetDir, 'ic_launcher_round.png'));
    console.log(`Generated ${dir}/ic_launcher_round.png (${iconSize}x${iconSize})`);

    // 3. Foreground adaptive icon (scaled inside 108dp canvas with padding)
    const innerSize = Math.round(fgSize * 0.72);
    const innerFg = await sharp(svgBuffer)
      .resize(innerSize, innerSize)
      .png()
      .toBuffer();

    await sharp({
      create: {
        width: fgSize,
        height: fgSize,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      }
    })
      .composite([{
        input: innerFg,
        top: Math.round((fgSize - innerSize) / 2),
        left: Math.round((fgSize - innerSize) / 2),
      }])
      .png()
      .toFile(path.join(targetDir, 'ic_launcher_foreground.png'));
    console.log(`Generated ${dir}/ic_launcher_foreground.png (${fgSize}x${fgSize})`);
  }

  // 4. Play Store 512x512 icon
  await sharp(svgBuffer)
    .resize(512, 512)
    .png()
    .toFile(path.resolve(rootDir, 'android', 'app', 'src', 'main', 'ic_launcher-web.png'));
  console.log('Generated ic_launcher-web.png (512x512)');

  // 5. Also copy 512x512 to public/icon.png and dist/icon.png
  await sharp(svgBuffer)
    .resize(512, 512)
    .png()
    .toFile(path.resolve(rootDir, 'public', 'icon.png'));
  console.log('Generated public/icon.png (512x512)');

  console.log('All icons successfully generated!');
}

generateIcons().catch(err => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
