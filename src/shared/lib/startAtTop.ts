import { useEffect } from "react";
import Router from "next/router";

// Any route change means the visitor is moving inside the app, not loading it.
let navigated = false;
if (typeof window !== "undefined") Router.events.on("routeChangeStart", () => (navigated = true));

export const isFirstLoad = () => !navigated;

/** A load or reload always starts at the hero: no restored scroll position, no leftover #section. */
export function useStartAtTop() {
  useEffect(() => {
    // scrollRestoration is read on the next load, so set it again when leaving.
    const forget = () => (history.scrollRestoration = "manual");
    window.addEventListener("pagehide", forget);

    let frame = 0;
    if (isFirstLoad()) {
      forget();
      if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
      const top = () => window.scrollTo({ top: 0, behavior: "instant" });
      top();
      // The browser's own hash jump can land after this effect.
      frame = requestAnimationFrame(() => {
        top();
        history.scrollRestoration = "auto";
      });
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pagehide", forget);
    };
  }, []);
}
