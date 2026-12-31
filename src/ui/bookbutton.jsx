import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./modules/book.button.module.css";

export default function Bookbutton({
  href = "/book",
  label = "Book a property",
  variant = "nav",
  className = "",
  ...prop
}) {
  const buttonRef = useRef(null);
  const topTextRef = useRef(null);
  const bottomTextRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(topTextRef.current, { yPercent: 0 });
      gsap.set(bottomTextRef.current, { yPercent: 100 });
    }, buttonRef);

    return () => ctx.revert();
  }, [label]);

  const animateRoll = (toBottom) => {
    const top = topTextRef.current;
    const bottom = bottomTextRef.current;
    if (!top || !bottom) return;

    gsap.killTweensOf([top, bottom]);
    gsap.to(top, {
      yPercent: toBottom ? -100 : 0,
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto",
    });
    gsap.to(bottom, {
      yPercent: toBottom ? 0 : 100,
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <a
      ref={buttonRef}
      href={href}
      data-variant={variant}
      className={`${styles.bookbutton} ${className}`.trim()}
      onMouseEnter={() => animateRoll(true)}
      onMouseLeave={() => animateRoll(false)}
      onFocus={() => animateRoll(true)}
      onBlur={() => animateRoll(false)}
      {...prop}
    >
      <span className={styles.textWrapper}>
        <span ref={topTextRef} className={styles.bookbuttonLink}>
          {label}
        </span>
        <span
          ref={bottomTextRef}
          className={`${styles.bookbuttonLink} ${styles.bottomText}`}
          aria-hidden="true"
        >
          {label}
        </span>
      </span>
    </a>
  );
}