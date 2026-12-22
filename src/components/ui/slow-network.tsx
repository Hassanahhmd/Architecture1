"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PageSkeleton } from "./skeleton";

/** A page that opens faster than this needs no placeholder. */
const PATIENCE_MS = 350;
/** After this the connection is gone rather than slow, so the visitor gets the old page back. */
const GIVE_UP_MS = 20_000;

/** Marks pictures that have arrived, which ends the shimmer in their place (skeleton.css). */
function usePictureMarks() {
  useEffect(() => {
    const mark = (event: Event) => {
      if (event.target instanceof HTMLImageElement) event.target.dataset.loaded = "";
    };
    // load and error do not bubble, so one listener on the way down covers every picture, now and later
    document.addEventListener("load", mark, true);
    document.addEventListener("error", mark, true);
    for (const image of document.images) if (image.complete && image.currentSrc) image.dataset.loaded = "";
    return () => {
      document.removeEventListener("load", mark, true);
      document.removeEventListener("error", mark, true);
    };
  }, []);
}

/** The link behind a plain click that opens a page here. Links that open a window, a file or another site do not count. */
function pageLink(event: MouseEvent): HTMLAnchorElement | null {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link || link.target === "_blank" || link.hasAttribute("download") || "inPlace" in link.dataset) return null;
  return link.origin === window.location.origin && link.pathname.endsWith("/") ? link : null;
}

/** What a visitor on a weak connection sees: the outline of the next page while it downloads. */
export function SlowNetwork({ label }: { label: string }) {
  const pathname = usePathname();
  const [waiting, setWaiting] = useState(false);
  const [shown, setShown] = useState(pathname);
  usePictureMarks();
  if (pathname !== shown) {
    setShown(pathname);
    setWaiting(false); // the new page is here
  }

  useEffect(() => {
    let timer = 0;
    const onClick = (event: MouseEvent) => {
      const link = pageLink(event);
      if (!link) return;
      const from = window.location.pathname;
      // the newest click decides: one on the page already open cancels the wait for another
      window.clearTimeout(timer);
      setWaiting(false);
      if (link.pathname === from) return;
      timer = window.setTimeout(() => {
        if (window.location.pathname !== from) return;
        setWaiting(true);
        timer = window.setTimeout(() => setWaiting(false), GIVE_UP_MS);
      }, PATIENCE_MS);
    };
    const onReturn = () => setWaiting(false); // back from another site, straight out of the browser's memory
    document.addEventListener("click", onClick);
    window.addEventListener("pageshow", onReturn);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("click", onClick);
      window.removeEventListener("pageshow", onReturn);
    };
  }, []);

  return (
    <>
      {/* always there and empty, because screen readers skip a status that arrives with its text already in it */}
      <div role="status" className="sr-only">
        {waiting ? label : ""}
      </div>
      {waiting && <PageSkeleton />}
    </>
  );
}
