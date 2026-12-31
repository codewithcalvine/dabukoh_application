import { useRef } from "react";
import style from "../modules/hero.module.css";
import HeroImage from "../ui/herovideo.jsx";
import Menu from "../menubar/menu.jsx";
import useHeroSplitText from "../hooks/useHeroSplitText.jsx";
import useHeroScrollShrink from "../hooks/useHeroScrollShrink.jsx";

export default function Hero({ isSmootherReady = true }) {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);

  useHeroSplitText(headlineRef, {
    enabled: isSmootherReady,
    delay: 0.18,
    duration: 0.9,
    stagger: 0.14,
    yPercent: 100,
  });

  useHeroScrollShrink(heroRef, {
    enabled: isSmootherReady,
    maxInset: 16,
    maxBottomRadius: 28,
  });

  return (
    <section ref={heroRef} className={style.hero}>
      <Menu />
      <HeroImage />
      <div className={style.herocontent}>
        <h1 ref={headlineRef} className={style.herotext}>
          <span className={style.line}>Homes elevated.</span>
          <span className={style.line}>Life simplified.</span>
        </h1>
      </div>
    </section>
  );
}