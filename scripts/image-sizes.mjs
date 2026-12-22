// Makes the smaller copies of every project picture that phones download instead of the full file.
// Usage: npm run images:sizes. Existing copies are kept unless the original is newer. The widths match
// `images` in next.config.ts and src/lib/image-loader.ts picks between them.
import sharp from "sharp";
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";

const dir = path.join(process.cwd(), "public/images/projects");
const QUALITY = { 256: 70, 640: 74, 1080: 76 };

const modified = (file) => stat(file).then((info) => info.mtimeMs, () => 0);

async function copy(file, width) {
  const source = path.join(dir, file);
  const target = path.join(dir, `w${width}`, file);
  if ((await modified(target)) >= (await modified(source))) return 0;
  await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY[width], effort: 6 }).toFile(target);
  return 1;
}

const files = (await readdir(dir)).filter((name) => name.endsWith(".webp"));
for (const width of Object.keys(QUALITY).map(Number)) {
  await mkdir(path.join(dir, `w${width}`), { recursive: true });
  const made = await Promise.all(files.map((file) => copy(file, width)));
  console.log(`w${width}: ${made.reduce((sum, one) => sum + one, 0)} made, ${files.length} in all`);
}
