// Static export on GitHub Pages: there is no image server, so every size is a file made ahead of time.
// Project pictures have smaller copies in w256, w640 and w1080 (npm run images:sizes) and a phone gets
// the smallest one that still fills its screen. Every other image has one size, already optimised.
// The base path is added here because next/image leaves it out for a custom loader.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const PROJECTS = "/images/projects/";

/** Widths with a ready copy, smallest first. Anything wider gets the original (up to 1600 px). */
export const copyWidths = [256, 640, 1080];

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  const copy = src.startsWith(PROJECTS) && copyWidths.find((ready) => width <= ready);
  return `${basePath}${copy ? src.replace(PROJECTS, `${PROJECTS}w${copy}/`) : src}`;
}
