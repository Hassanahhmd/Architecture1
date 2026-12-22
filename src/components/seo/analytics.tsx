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

/** Without any interaction, load the tools this long after the page has loaded. */
const FALLBACK_DELAY_MS = 8000;
/** The first touch or scroll belongs to the visitor: the tools keep a weak phone busy for most of a second. */
const AFTER_TOUCH_MS = 2500;

const gaStub = `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config','${gaId}');`;
const clarityStub = `window.clarity=window.clarity||function(){(clarity.q=clarity.q||[]).push(arguments);};`;

const toolUrls = [
  gaId && `https://www.googletagmanager.com/gtag/js?id=${gaId}`,
  clarityId && `https://www.clarity.ms/tag/${clarityId}`,
].filter(Boolean);

/** The stubs queue events straight away. The tools themselves are heavy, so they download on the
 *  first interaction, once its own work is done, or after the fallback delay, and then send whatever was queued. */
const loader = `(function(){
${gaId ? gaStub : ""}
${clarityId ? clarityStub : ""}
var events=['pointerdown','touchstart','keydown','scroll'],timer=0,done=false;
function load(){
if(done)return;done=true;clearTimeout(timer);
${JSON.stringify(toolUrls)}.forEach(function(src){var s=document.createElement('script');s.async=true;s.src=src;document.head.appendChild(s);});
}
function wait(){if(!done)timer=setTimeout(load,${FALLBACK_DELAY_MS});}
function touched(){events.forEach(function(e){removeEventListener(e,touched);});setTimeout(load,${AFTER_TOUCH_MS});}
events.forEach(function(e){addEventListener(e,touched,{passive:true});});
if(document.readyState==='complete')wait();else addEventListener('load',wait,{once:true});
})();`;

/** Google Analytics 4 and Microsoft Clarity. Each loads only when its ID is set in config/site.ts. */
export function Analytics() {
  if (toolUrls.length === 0) return null;
  return (
    <Script id="analytics-loader" strategy="afterInteractive">
      {loader}
    </Script>
  );
}
