import Bookbutton from "../ui/bookbutton.jsx";
import styles from "./modules/book.button.module.css";

export default function ServiceActionButton({
  ctaLabel = "Book a property",
  ctaHref = "/book",
  ctaVariant = "primary",
  serviceId,
  className = "",
}) {
  return (
    <Bookbutton
      label={ctaLabel}
      href={ctaHref}
      variant={ctaVariant}
      data-service-id={serviceId}
      className={`${styles.bookbutton} ${className}`.trim()}
    />
  );
}