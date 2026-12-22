// Static export on GitHub Pages: when the site is built for a project path, next/image
// does not add that base path when images are unoptimised. Images are already
// optimised at build time (scripts/images.mjs), so the loader only prefixes the path.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function imageLoader({ src }: { src: string }): string {
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  return `${basePath}${src}`;
}
