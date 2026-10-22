import styles from "./InsuranceInfo.module.css";
import autosureLogo from "../assets/autosure-logo-jul-2021.png";

const INSURANCE_URL =
  "https://www.turners.co.nz/Cars/finance-insurance/car-insurance/";

function InsuranceInfo() {
  return (
    <section id="insurance" className={styles.insurance}>
      <h2 className={styles.heading}>
        Get Car Insurance from the car experts. It’s quick, easy and affordable.
      </h2>
      <p>
        We’ve got you covered from comprehensive, third party fire &amp; theft,
        to third party property damage.
      </p>

      <div className={styles.columns}>
        <div>
          <p className={styles.benefitsTitle}>Benefits include:</p>
          <ul className={styles.benefits}>
            <li>Replacement vehicle cover</li>
            <li>Keys &amp; locks</li>
            <li>Emergency travel, accommodation &amp; repairs</li>
            <li>Towing &amp; storage</li>
            <li>Optional excess-free windscreen and window glass</li>
            <li>Optional AA Roadside Assistance cover</li>
          </ul>
        </div>
        <img
          className={styles.logo}
          src={autosureLogo}
          alt="Autosure Insurance"
        />
      </div>

      <p>
        Get a quick quote today, call <a href="tel:0800887637">0800 TURNERS</a>{" "}
        (0800 887 637) or email us at{" "}
        <a href="mailto:contact@turners.co.nz">contact@turners.co.nz</a>
      </p>
      <p>
        We’ve got several different Insurance products available, and will offer
        you the best product for your needs.
      </p>
      <p>
        You can purchase car insurance for any vehicle you own, even if you
        didn’t buy it at Turners (subject to underwriting criteria).
      </p>

      <a
        className={styles.faqButton}
        href={INSURANCE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        View Car Insurance FAQs
      </a>
    </section>
  );
}

export default InsuranceInfo;
