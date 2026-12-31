import { useRef } from 'react';
import gsap from 'gsap';
import styles from './modules/book.button.module.css';

export default function Bookbutton() {
  const topTextRef = useRef(null);
  const bottomTextRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(topTextRef.current, {
      yPercent: -100,
      duration: 0.35,
      ease: 'power3.out',
    });
    gsap.to(bottomTextRef.current, {
      yPercent: -100,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  const handleMouseLeave = () => {
    gsap.to([topTextRef.current, bottomTextRef.current], {
      yPercent: 0,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  return (
    <a
      href="/book"
      className={styles.bookbutton}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span className={styles.textWrapper}>
        <span ref={topTextRef} className={styles.bookbuttonLink}>
          Book a property
        </span>
        <span
          ref={bottomTextRef}
          className={`${styles.bookbuttonLink} ${styles.bottomText}`}
          aria-hidden="true"
        >
          Book a property
        </span>
      </span>
    </a>
  );
}