import { useLayoutEffect } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export default function useHeroSplitText(
  targetRef,
  {
    enabled = true,
    delay = 0.25,
    duration = 0.9,
    stagger = 0.14,
    yPercent = 105,
    ease = "power3.out",
    fontTimeoutMs = 250,
  } = {}
) {
  useLayoutEffect(() => {
    const el = targetRef?.current;
    if (!el || !enabled) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const originalHtml = el.innerHTML;
    let active = true;
    let started = false;
    let timeoutId = null;
    let split = null;
    let tween = null;

    // Hide before first paint so the resting headline never flashes
    el.style.visibility = "hidden";

    const cleanupDom = () => {
      if (tween) {
        tween.kill();
        tween = null;
      }
      if (split) {
        try {
          split.revert();
        } catch {
          // Ignore if StrictMode already mutated nodes
        }
        split = null;
      }
      gsap.killTweensOf(el);
      el.style.removeProperty("visibility");
      el.style.removeProperty("opacity");
      el.style.removeProperty("transform");

      if (el.querySelector(".hero-split-line, .hero-split-mask")) {
        el.innerHTML = originalHtml;
      }
    };

    const startReveal = () => {
      if (!active || started || !targetRef.current) return;
      started = true;
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
        timeoutId = null;
      }

      const host = targetRef.current;

      if (host.querySelector(".hero-split-line, .hero-split-mask")) {
        host.innerHTML = originalHtml;
      }

      split = new SplitText(host, {
        type: "lines",
        linesClass: "hero-split-line",
        mask: "lines",
      });

      const targets = split.lines;
      targets.forEach((line) => {
        line.style.whiteSpace = "nowrap";
        line.style.removeProperty("opacity");
      });

      // Reveal container only after lines are parked below their masks
      gsap.set(targets, { yPercent });
      el.style.visibility = "visible";

      tween = gsap.fromTo(
        targets,
        { yPercent },
        {
          yPercent: 0,
          duration,
          stagger,
          delay,
          ease,
          clearProps: "transform",
        }
      );
    };

    if (document.fonts?.status === "loaded") {
      startReveal();
    } else if (document.fonts?.ready) {
      timeoutId = window.setTimeout(startReveal, fontTimeoutMs);
      document.fonts.ready.then(() => {
        if (active) startReveal();
      });
    } else {
      startReveal();
    }

    return () => {
      active = false;
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      cleanupDom();
    };
  }, [targetRef, enabled, delay, duration, stagger, yPercent, ease, fontTimeoutMs]);
}