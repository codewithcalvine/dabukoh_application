import { useEffect, useState } from "react";
import styles from "../modules/menu.module.css";
import Bookbutton from "../ui/bookbutton.jsx";

const MENU_LINKS = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Properties", link: "/properties" },
  { name: "Contact", link: "/contact" },
];

export default function Menu({ logoSrc }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth > 768) setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.menu}>
      <div className={styles.menuLogo}>
        <a href="/" aria-label="Dabuko Realestate Home" onClick={closeMenu}>
          {logoSrc ? (
            <img src={logoSrc} alt="Dabuko Realestate logo" />
          ) : (
            <span className={styles.brandName}>Dabuko Realestate</span>
          )}
        </a>
      </div>

      {/* Desktop navigation */}
      <nav aria-label="Primary navigation" className={styles.desktopNav}>
        <ul className={styles.menuLinks}>
          {MENU_LINKS.map((item) => (
            <li className={styles.menuLink} key={item.link}>
              <a href={item.link}>{item.name}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.desktopCta}>
        <Bookbutton variant="nav" label="Book a property" href="/book" />
      </div>

      {/* Mobile hamburger trigger */}
      <button
        type="button"
        className={`${styles.hamburger} ${isOpen ? styles.hamburgerOpen : ""}`}
        aria-expanded={isOpen}
        aria-controls="mobile-drawer"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className={styles.hamburgerLine} />
        <span className={styles.hamburgerLine} />
      </button>

      {/* Mobile drawer */}
      <nav
        id="mobile-drawer"
        aria-label="Mobile navigation"
        className={`${styles.mobileDrawer} ${isOpen ? styles.mobileDrawerOpen : ""}`}
      >
        <ul className={styles.mobileLinks}>
          {MENU_LINKS.map((item, index) => (
            <li
              className={styles.mobileLinkItem}
              key={item.link}
              style={{ "--stagger-index": index }}
            >
              <a
                href={item.link}
                className={styles.mobileLink}
                onClick={closeMenu}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <div
          className={styles.mobileCta}
          style={{ "--stagger-index": MENU_LINKS.length }}
          onClick={closeMenu}
        >
          <Bookbutton variant="nav" label="Book a property" href="/book" />
        </div>
      </nav>
    </header>
  );
}