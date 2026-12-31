import { useEffect } from "react";

/**
 * Scrubs a hero section's inset/scale and bottom corner radius
 * simultaneously as the user scrolls toward the next component.
 * Resets cleanly to default when at the top, on unmount, or on bfcache restore.
 */
export default function useHeroScrollShrink(
  heroRef,
  {
    maxInset = 16,
    maxBottomRadius = 28,
    travelDistance = null,
    enabled = true,
  } = {}
) {
  useEffect(() => {
    const heroEl = heroRef?.current;
    if (!heroEl) return;

    const resetStyles = () => {
      heroEl.style.willChange = "";
      heroEl.style.transformOrigin = "";
      heroEl.style.transform = "";
      heroEl.style.borderBottomLeftRadius = "";
      heroEl.style.borderBottomRightRadius = "";
    };

    if (!enabled) {
      resetStyles();
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      resetStyles();
      return;
    }

    let rafId = null;

    const update = () => {
      rafId = null;

      const rect = heroEl.getBoundingClientRect();

      // Guard against sub-pixel scroll restoration or top-of-page rest
      if (window.scrollY <= 2 || rect.top >= 0) {
        resetStyles();
        return;
      }

      const distance = Math.max(
        1,
        travelDistance ?? heroEl.offsetHeight ?? window.innerHeight
      );

      const rawProgress = -rect.top / distance;
      const progress = Math.min(1, Math.max(0, rawProgress));

      if (progress <= 0) {
        resetStyles();
        return;
      }

      const width = rect.width || heroEl.offsetWidth || window.innerWidth;
      const targetScale = Math.max(
        0.85,
        (width - maxInset * 2 * progress) / width
      );
      const translateY = maxInset * 0.5 * progress;
      const radius = maxBottomRadius * progress;

      heroEl.style.willChange = "transform, border-radius";
      heroEl.style.transformOrigin = "center top";
      heroEl.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${targetScale.toFixed(4)})`;
      heroEl.style.borderBottomLeftRadius = `${radius.toFixed(2)}px`;
      heroEl.style.borderBottomRightRadius = `${radius.toFixed(2)}px`;
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onPageShow = () => {
      resetStyles();
      onScrollOrResize();
    };

    // Start strictly flush at default state
    resetStyles();
    if (window.scrollY > 2) update();

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    window.addEventListener("pageshow", onPageShow);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("pageshow", onPageShow);
      resetStyles();
    };
  }, [heroRef, maxInset, maxBottomRadius, travelDistance, enabled]);
}