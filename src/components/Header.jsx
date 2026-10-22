import styles from "./Header.module.css";
import logo from "../assets/square_logo_turners.png";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <img className={styles.logo} src={logo} alt="Turners logo" />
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
            <li>
              <a
                href="https://www.turners.co.nz/Cars/finance-insurance/car-insurance/"
                target="_blank"
                rel="noopener noreferrer"
              >
                FAQ
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className={styles.stripe} aria-hidden="true"></div>
    </header>
  );
}

export default Header;
