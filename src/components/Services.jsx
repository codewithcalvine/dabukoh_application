import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../modules/services.module.css";
import ServiceActionButton from "../ui/ServiceActionButton.jsx";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    id: "01",
    title: "Asset Stewardship",
    metric: "Yield Optimization",
    summary:
      "Dynamic rent positioning, monthly owner statements, and disciplined operating budgets built for high-value residential portfolios.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    alt: "Modern residential interior architecture",
    href: "/book?service=stewardship",
  },
  {
    id: "02",
    title: "Tenant Placement",
    metric: "Vetted Occupancy",
    summary:
      "Income verification, lease governance, and structured onboarding that minimize turnover and protect cash flow.",
    image: "https://images.unsplash.com/photo-1560880534-7252bfd907d5?ixid",
    alt: "Architectural gallery and interior hall",
    href: "/book?service=placement",
  },
  {
    id: "03",
    title: "Equity & Upkeep",
    metric: "Preventive Care",
    summary:
      "Scheduled inspections, vetted contractors, and capital-improvement tracking so properties age like trophies.",
    image:
      "https://images.unsplash.com/photo-1616486788371-62d930495c44?w=1920&q=85",
    alt: "Warm layered architectural lighting in a residential room",
    href: "/book?service=upkeep",
  },
];

const CONSTANT_CTA = {
  label: "Book a property",
  variant: "primary",
};

export default function Services() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-service-header]", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from("[data-service-row]", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        delay: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          once: true,
        },
      });

      gsap.from("[data-service-preview]", {
        y: 44,
        scale: 0.97,
        opacity: 0,
        duration: 0.85,
        delay: 0.18,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="services-heading"
    >
      <div className={styles.header}>
        <span className={styles.eyebrow} data-service-header>
          Capabilities
        </span>
        <h2 id="services-heading" className={styles.heading} data-service-header>
          Built for owners who treat property as capital.
        </h2>
      </div>

      <div className={styles.grid}>
        <ul className={styles.list}>
          {SERVICES.map((service, index) => {
            const isActive = index === activeIndex;
            return (
              <li
                key={service.id}
                data-service-row
                className={`${styles.row} ${isActive ? styles.rowActive : ""}`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
              >
                <button
                  type="button"
                  className={styles.rowButton}
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                >
                  <span className={styles.index}>{service.id}</span>
                  <span className={styles.rowBody}>
                    <span className={styles.rowTop}>
                      <span className={styles.title}>{service.title}</span>
                      <span className={styles.metric}>{service.metric}</span>
                    </span>
                    <span className={styles.summary}>{service.summary}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <aside
          className={styles.previewPane}
          data-service-preview
          aria-label="Service preview"
        >
          <div className={styles.frame}>
            <img
              key={activeService.id}
              src={activeService.image}
              alt={activeService.alt}
              loading="eager"
              decoding="async"
            />
          </div>
          <div className={styles.previewFooter}>
            <span className={styles.caption}>
              {activeService.id} — {activeService.metric}
            </span>
            <ServiceActionButton
              serviceId={activeService.id}
              ctaLabel={CONSTANT_CTA.label}
              ctaHref={activeService.href}
              ctaVariant={CONSTANT_CTA.variant}
            />
          </div>
        </aside>
      </div>
    </section>
  );
}