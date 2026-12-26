import { useEffect } from "react";

import { introDelay } from "@/shared/components/Preloader";

export function useScrollSpy(sectionIds: string[]) {
  useEffect(() => {
    // On a full load the preloader keeps the hero in view; only jump on in-app navigation.
    if (window.location.hash && introDelay() === 0) {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;

        const hash = `#${visible.target.id}`;
        if (window.location.hash !== hash) {
          window.history.replaceState(null, "", hash);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);
}
