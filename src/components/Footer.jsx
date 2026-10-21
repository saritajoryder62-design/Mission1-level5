import styles from "./Footer.module.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.stripe} aria-hidden="true"></div>
      <div className={styles.inner}>
        <p className={styles.note}>
          Prototype built for Mission Ready – Mission 1. Not a real insurance
          quote.
        </p>
        <p className={styles.small}>
          Vehicle type recognition powered by a cloud AI service. © {year}{" "}
          Sarita-Jo Ryder
        </p>
      </div>
    </footer>
  );
}

export default Footer;
