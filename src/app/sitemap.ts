import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { projects } from "@/features/projects/data";
import { siteUrl } from "@/config/site";

export const dynamic = "force-static";

const paths = ["", "/about", "/projects", "/tour", "/reels", "/estimator", "/book", "/library", "/guides/finishing-cost-egypt", "/lab/quiz", "/lab/lighting", "/lab/panorama", "/lab/materials"];

export default function sitemap(): MetadataRoute.Sitemap {
  const all = [...paths, ...projects.map((p) => `/projects/${p.slug}`)];
  return all.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}/`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}/`])) },
    })),
  );
}
