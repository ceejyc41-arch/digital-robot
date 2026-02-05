#!/usr/bin/env node
import fs from 'fs/promises';
import path from 'path';

async function main() {
  const srcArg = process.argv[2];
  if (!srcArg) {
    console.error('Usage: node scripts/import-robot-images.js <source-directory>');
    process.exit(1);
  }

  const absSrc = path.resolve(srcArg);
  const targetDir = path.resolve('src', 'assets', 'robots');
  await fs.mkdir(targetDir, { recursive: true });

  const exts = ['.png', '.jpg', '.jpeg', '.svg', '.webp', '.gif'];
  const entries = await fs.readdir(absSrc);
  const images = entries.filter((f) => exts.includes(path.extname(f).toLowerCase()));

  if (images.length === 0) {
    console.error('No image files found in', absSrc);
    process.exit(2);
  }

  // Copy up to 4 images, naming them robot1..robot4 preserving extension
  for (let i = 0; i < 4; i++) {
    if (!images[i]) break;
    const srcFile = path.join(absSrc, images[i]);
    const ext = path.extname(images[i]);
    const destFile = path.join(targetDir, `robot${i + 1}${ext}`);
    await fs.copyFile(srcFile, destFile);
    console.log(`Copied ${images[i]} -> ${destFile}`);
  }

  console.log('Import complete. Restart dev server if running and refresh the app.');
}

main().catch((err) => {
  console.error(err);
  process.exit(10);
});
