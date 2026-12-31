import { useRef } from "react";
import style from "../modules/hero.module.css";
import HeroImage from "../ui/herovideo.jsx";
import Menu from  "../menubar/menu.jsx";
import useSplitLines from "../hooks/useSplitLines.jsx";

export default function Hero({ isSmootherReady = true }) {
  const headlineRef = useRef(null);

  useSplitLines(headlineRef, {
    enabled: isSmootherReady,
    delay: 0.4,
    duration: 0.95,
    stagger: 0.14,
  });

  return (
    <section className={style.hero}>
      <Menu />
      <HeroImage />
      <div className={style.herocontent}>
        <h1 ref={headlineRef} className={style.herotext}>
          Homes built to look remarkable <br />
          and designed to live effortlessly.
        </h1>
      </div>
    </section>
  );
}