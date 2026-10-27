import { useState } from "react";
import styles from "./ContactForm.module.css";

// Sends the customer's details to Netlify Forms (see the hidden copy in index.html)
function ContactForm({ result }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      // Netlify Forms needs the fields URL-encoded, not JSON
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const confidence = result ? `${Math.round(result.probability * 100)}%` : "";

  return (
    <div className={styles.contact}>
      <h2 className={styles.heading}>Get a quote</h2>
      <p className={styles.intro}>
        Leave your details and the insurance team will contact you.
      </p>

      <p className={styles.notice}>
        <strong>Prototype only:</strong> this demo is not connected to Turners.
        Details go to the project owner, so please use test details.
      </p>

      <form name="contact" onSubmit={handleSubmit} className={styles.form}>
        <input type="hidden" name="form-name" value="contact" />
        <input type="hidden" name="vehicleType" value={result?.tagName ?? ""} />
        <input type="hidden" name="confidence" value={confidence} />

        {/* honeypot: people never see this, spam bots fill it in */}
        <p hidden>
          <label>
            Leave this empty: <input name="bot-field" tabIndex={-1} />
          </label>
        </p>

        <div className={styles.field}>
          <label htmlFor="contact-name" className={styles.label}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-phone" className={styles.label}>
            Phone number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            minLength={7}
            maxLength={20}
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-address" className={styles.label}>
            Address <span className={styles.optional}>(optional)</span>
          </label>
          <input
            id="contact-address"
            name="address"
            type="text"
            autoComplete="street-address"
            maxLength={200}
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-message" className={styles.label}>
            Message <span className={styles.optional}>(optional)</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            maxLength={500}
            className={`${styles.input} ${styles.textarea}`}
          />
        </div>

        {result && (
          <p className={styles.vehicle}>
            Your result ({result.tagName}, {confidence}) will be sent with your
            details.
          </p>
        )}

        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send my details"}
        </button>

        <div aria-live="polite">
          {status === "sent" && (
            <p className={styles.success}>
              Thanks, your details were sent. We'll be in touch soon.
            </p>
          )}
          {status === "error" && (
            <p className={styles.error}>
              Sorry, your details couldn't be sent. Please try again.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

export default ContactForm;
