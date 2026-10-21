import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logoMark} aria-hidden="true">
            T
          </span>
          <div>
            <p className={styles.title}>Turners Car Insurance</p>
            <p className={styles.tagline}>Vehicle Type Checker – Prototype</p>
          </div>
        </div>

        <nav aria-label="Main">
          <ul className={styles.navList}>
            <li>
              <a href="#upload">Upload</a>
            </li>
            <li>
              <a href="#result">Result</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
          </ul>
        </nav>
      </div>
      <div className={styles.stripe} aria-hidden="true"></div>
    </header>
  );
}

export default Header;
