import Script from "next/script";
import { site } from "@/config/site";

/** IDs are validated so nothing from config can break out of the inline scripts below. */
const gaId = /^G-[A-Z0-9]+$/.test(site.analytics.gaId) ? site.analytics.gaId : "";
const clarityId = /^[a-z0-9]+$/.test(site.analytics.clarityId) ? site.analytics.clarityId : "";

/** Hosts the content security policy must allow, only for the tools that are switched on. */
export const analyticsHosts = {
  script: [gaId && "https://www.googletagmanager.com", clarityId && "https://www.clarity.ms https://*.clarity.ms"].filter(Boolean).join(" "),
  connect: [gaId && "https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com", clarityId && "https://*.clarity.ms"].filter(Boolean).join(" "),
  img: [gaId && "https://*.google-analytics.com https://www.googletagmanager.com", clarityId && "https://*.clarity.ms https://c.bing.com"].filter(Boolean).join(" "),
};

/** Google Analytics 4 and Microsoft Clarity. Each loads only when its ID is set in config/site.ts. */
export function Analytics() {
  return (
    <>
      {gaId ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      ) : null}
      {clarityId ? (
        <Script id="clarity-init" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId}");`}
        </Script>
      ) : null}
    </>
  );
}
