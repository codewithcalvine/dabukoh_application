import { useEffect, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function useScrollSmoother({
  wrapper = "#smooth-wrapper",
  content = "#smooth-content",
  smooth = 1.2,
  effects = true,
  smoothTouch = 0.1,
} = {}) {
  const [isReady, setIsReady] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollSmoother.create({
        wrapper,
        content,
        smooth,
        effects,
        smoothTouch,
      });
    });

    setIsReady(true);

    return () => {
      setIsReady(false);
      ctx.revert();
    };
  }, [wrapper, content, smooth, effects, smoothTouch]);

  // Recalculate trigger positions after child animation hooks & layout settle
  useEffect(() => {
    if (!isReady) return;
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [isReady]);

  return isReady;
}