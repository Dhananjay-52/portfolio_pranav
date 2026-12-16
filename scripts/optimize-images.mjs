import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_ROOT = path.resolve('public/projects');
const THUMB_ROOT = path.resolve('public/projects-thumb');

async function main() {
  await fs.mkdir(THUMB_ROOT, { recursive: true });
  const folders = await fs.readdir(SRC_ROOT, { withFileTypes: true });

  let count = 0;
  let totalOrigBytes = 0;
  let totalWebpBytes = 0;
  let totalAvifBytes = 0;

  for (const dir of folders) {
    if (!dir.isDirectory()) continue;
    const srcDir = path.join(SRC_ROOT, dir.name);
    const outDir = path.join(THUMB_ROOT, dir.name);
    await fs.mkdir(outDir, { recursive: true });

    const files = await fs.readdir(srcDir);
    for (const file of files) {
      if (!/\.(jpe?g|png)$/i.test(file)) continue;
      const srcPath = path.join(srcDir, file);
      const base = file.replace(/\.[^.]+$/, '');
      const webpPath = path.join(outDir, `${base}.webp`);
      const avifPath = path.join(outDir, `${base}.avif`);

      const stat = await fs.stat(srcPath);
      totalOrigBytes += stat.size;

      const pipeline = sharp(srcPath).rotate().resize({
        width: 640,
        withoutEnlargement: true,
      });

      await pipeline.clone().webp({ quality: 80 }).toFile(webpPath);
      await pipeline.clone().avif({ quality: 62, effort: 4 }).toFile(avifPath);

      const webpStat = await fs.stat(webpPath);
      const avifStat = await fs.stat(avifPath);
      totalWebpBytes += webpStat.size;
      totalAvifBytes += avifStat.size;
      count++;
    }
  }

  console.log(JSON.stringify({
    count,
    totalOrigMB: +(totalOrigBytes / (1024 * 1024)).toFixed(2),
    totalWebpMB: +(totalWebpBytes / (1024 * 1024)).toFixed(2),
    totalAvifMB: +(totalAvifBytes / (1024 * 1024)).toFixed(2),
    webpSavingsPct: +((1 - totalWebpBytes / totalOrigBytes) * 100).toFixed(1),
    avifSavingsPct: +((1 - totalAvifBytes / totalOrigBytes) * 100).toFixed(1),
  }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
