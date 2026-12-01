"use client";

import { useEffect } from "react";

/**
 * Opens the collapsed topic that holds the element named in the URL fragment.
 *
 * Long-form sections are `<details>` so a page opens short. A link to
 * `/cladding/#some-heading` must still land on visible copy, so on load, on a
 * fragment change and after an in-page link click this opens the enclosing
 * `<details>` and scrolls the target into view. Without JavaScript the
 * heading is still the visible `<summary>`, so the link lands on it.
 */
export default function OpenTargetDetails() {
  useEffect(() => {
    function openTarget() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) {
        return;
      }
      const target = document.getElementById(id);
      const details = target?.closest("details");
      if (target && details && !details.open) {
        details.open = true;
        target.scrollIntoView();
      }
    }

    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href*='#']");
      if (link) {
        // Let the router or the browser update the fragment first.
        window.setTimeout(openTarget, 0);
      }
    }

    openTarget();
    window.addEventListener("hashchange", openTarget);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", openTarget);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
