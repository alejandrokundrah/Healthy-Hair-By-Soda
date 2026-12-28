import { useEffect } from "react";

// Fades in [data-reveal] blocks as they scroll into view. Only blocks still below the
// screen are hidden, so the page stays fully readable without JavaScript.
export function useReveal(pathname: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const pending: Element[] = [];
    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.classList.add("reveal", "reveal-pending");
      observer.observe(element);
      pending.push(element);
    }
    return () => {
      observer.disconnect();
      for (const element of pending) element.classList.remove("reveal-pending");
    };
  }, [pathname]);
}
