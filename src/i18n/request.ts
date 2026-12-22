import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing-config";
import { namespaces } from "./namespaces";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const entries = await Promise.all(
    namespaces.map(async (ns) => [ns, (await import(`./messages/${locale}/${ns}.json`)).default] as const),
  );
  return {
    locale,
    messages: Object.fromEntries(entries),
    // A message missing from a server component stops the build. By default next-intl only logs it and prints the key on the page.
    onError: (error) => {
      throw error;
    },
  };
});
