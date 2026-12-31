import { useRef } from "react";
import styles from "../modules/overview.module.css";
import useSplitLines from "../hooks/useSplitLines.jsx";

const DEFAULT_IMAGES = {
  imgOne: {
    src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80",
    alt: "Modern residential apartment exterior",
  },
  imgTwo: {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80",
    alt: "Sunlit living room interior",
  },
  imgThree: {
    src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=400&q=80",
    alt: "House keys handover for a managed property",
  },
};

const SPLIT_OPTIONS = {
  trigger: "scroll",
  animateOpacity: true,
  fromOpacity: 0.15,
  nowrap: false,
  delay: 0.12,
  duration: 0.9,
  stagger: 0.12,
  yPercent: 85,
  ease: "power3.out",
  start: "top 82%",
};

function InlinePhoto({ src, alt }) {
  return (
    <span className={styles.inlineImage}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </span>
  );
}

export default function Overview({
  imgOne = DEFAULT_IMAGES.imgOne.src,
  imgTwo = DEFAULT_IMAGES.imgTwo.src,
  imgThree = DEFAULT_IMAGES.imgThree.src,
}) {
  const statementRef = useRef(null);

  useSplitLines(statementRef, SPLIT_OPTIONS);

  return (
    <section className={styles.section} aria-labelledby="overview-heading">
      <h2 id="overview-heading" ref={statementRef} className={styles.statement}>
        Full-service stewardship for{" "}
        <InlinePhoto src={imgOne} alt={DEFAULT_IMAGES.imgOne.alt} /> high-value
        assets maximizing yield, vetting{" "}
        <InlinePhoto src={imgTwo} alt={DEFAULT_IMAGES.imgTwo.alt} /> qualified
        tenants, and preserving{" "}
        <InlinePhoto src={imgThree} alt={DEFAULT_IMAGES.imgThree.alt} />{" "}
        long-term equity.
      </h2>
    </section>
  );
}