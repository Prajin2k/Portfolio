import { useEffect } from "react";

// Watch lazy route content and new filter results. No element starts hidden.
export function useReveals() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const queued = new WeakSet<Element>();
    const selector =
      ".title, .timeline article, .grid2:not(.motionRow) > *, .split > *, .page > .card, .page > .options, .page > .buttons, .page > .search, .resume img, .headline, .simulator, #architecture, .skills > .options button, .contact label, .page > article, .page > section, .page > .tags,.page > h2, .page > .options > button,.timeline, .split > div > article, .featureList li,.workflow, .page > section > h2, .page > section > small, .page > section > p";
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target;
          observer.unobserve(node);
          if (reduce.matches || !(node instanceof HTMLElement)) continue;
          const sibling = Array.prototype.indexOf.call(
            node.parentElement?.children ?? [],
            node,
          );
          const delay = node.matches(".timeline article")
            ? Math.min(sibling, 3) * 165
            : node.matches(".page > .options button")
              ? sibling * 70
              : Math.min(order++, 4) * 85;
          node.style.setProperty("--wait", delay + "ms");
          node.classList.add("revealed");
        }
      },
      { rootMargin: "0px 0px 20px" },
    );
    function scan(root: Element) {
      const watch = (node: Element) => {
        if (!queued.has(node)) {
          queued.add(node);
          observer.observe(node);
        }
      };
      if (root.matches(selector)) watch(root);
      root.querySelectorAll(selector).forEach(watch);
    }
    scan(document.body);
    const changes = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes)
          if (node instanceof HTMLElement) scan(node);
        for (const node of record.removedNodes)
          if (node instanceof HTMLElement) {
            observer.unobserve(node);
            node
              .querySelectorAll(selector)
              .forEach((el) => observer.unobserve(el));
          }
      }
    });
    changes.observe(document.body, { subtree: true, childList: true });
    return () => {
      changes.disconnect();
      observer.disconnect();
    };
  }, []);
}
