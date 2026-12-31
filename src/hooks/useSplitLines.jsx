import { useEffect } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export default function useSplitLines(
  targetRef,
  {
    delay = 0.19,
    duration = 0.8,
    stagger = 0.12,
    yPercent = 100,
    ease = "power3.out",
  } = {}
) {
  useEffect(() => {
    const el = targetRef?.current;
    if (!el) return;

    let cancelled = false;
    let ctx;

    const runAnimation = () => {
      if (cancelled || !targetRef.current) return;

      ctx = gsap.context(() => {
        const split = new SplitText(targetRef.current, {
          type: "lines",
          linesClass: "split-line",
        });

        gsap.from(split.lines, {
          yPercent,
          opacity: 0,
          duration,
          stagger,
          delay,
          ease,
          clearProps: "transform,opacity",
        });

        return () => {
          split.revert();
        };
      }, targetRef);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(runAnimation);
    } else {
      runAnimation();
    }

    return () => {
      cancelled = true;
      if (ctx) ctx.revert();
    };
  }, [targetRef, delay, duration, stagger, yPercent, ease]);
}