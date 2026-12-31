import { useLayoutEffect } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

/**
 * Splits text into lines with GSAP SplitText and reveals them cleanly.
 * - Hero: pass { trigger: "immediate", animateOpacity: false, nowrap: true }
 * - Overview: pass { animateOpacity: true, nowrap: false }
 */
export default function useSplitLines(
  targetRef,
  {
    enabled = true,
    trigger = "scroll", // "scroll" | "immediate"
    animateOpacity = false,
    fromOpacity = 0,
    delay = 0.12,
    duration = 0.85,
    stagger = 0.12,
    yPercent = 100,
    ease = "power3.out",
    start = "top 85%",
    toggleActions = "play none none reset",
    nowrap = false,
  } = {}
) {
  useLayoutEffect(() => {
    const el = targetRef?.current;
    if (!el || !enabled) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    let cancelled = false;
    let ctx;
    let split;

    // Immediate pre-paint mask for hero so lines never flash before fonts settle
    if (trigger === "immediate") {
      gsap.set(el, { visibility: "hidden" });
    }

    const runAnimation = () => {
      if (cancelled || !targetRef.current) return;

      const host = targetRef.current;

      ctx = gsap.context(() => {
        split = new SplitText(host, {
          type: "lines",
          linesClass: "split-line",
        });

        if (nowrap) {
          split.lines.forEach((line) => {
            line.style.whiteSpace = "nowrap";
          });
        }

        const fromVars = { yPercent };
        const toVars = {
          yPercent: 0,
          duration,
          stagger,
          delay,
          ease,
          clearProps: "transform",
        };

        if (animateOpacity) {
          fromVars.opacity = fromOpacity;
          toVars.opacity = 1;
          toVars.clearProps = "transform,opacity";
        } else {
          gsap.set(split.lines, { clearProps: "opacity" });
        }

        gsap.set(split.lines, fromVars);
        gsap.set(host, { visibility: "visible" });

        if (trigger === "immediate") {
          gsap.to(split.lines, toVars);
        } else {
          gsap.to(split.lines, {
            ...toVars,
            scrollTrigger: {
              trigger: host,
              start,
              toggleActions,
              invalidateOnRefresh: true,
            },
          });
        }
      }, targetRef);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(runAnimation);
    } else {
      runAnimation();
    }

    const onPageShow = () => {
      if (trigger !== "immediate") {
        ScrollTrigger.refresh();
      }
    };

    window.addEventListener("pageshow", onPageShow);

    return () => {
      cancelled = true;
      window.removeEventListener("pageshow", onPageShow);
      gsap.set(el, { clearProps: "visibility" });
      if (ctx) ctx.revert();
      if (split) split.revert();
    };
  }, [
    targetRef,
    enabled,
    trigger,
    animateOpacity,
    fromOpacity,
    delay,
    duration,
    stagger,
    yPercent,
    ease,
    start,
    toggleActions,
    nowrap,
  ]);
}