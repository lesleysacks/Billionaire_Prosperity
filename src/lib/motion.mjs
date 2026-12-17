/**
 * Scroll reveal. Browsers with scroll-driven animations get it from CSS
 * (css/motion.css). Older browsers fall back to an IntersectionObserver that
 * adds .is-visible. Returns a cleanup function.
 */
export function supportsScrollTimeline() {
  return typeof CSS !== "undefined" && CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
}

export function initRevealFallback(root = document) {
  const targets = root.querySelectorAll("[data-reveal]:not(.is-visible)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (supportsScrollTimeline() || reduce || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  targets.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
