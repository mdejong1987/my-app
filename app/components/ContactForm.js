"use client";

import { useState } from "react";

// Netlify Forms: Netlify herkent het formulier bij het deployen aan de
// statische kopie in public/__forms.html. Hier versturen we via fetch naar
// dat bestand, zodat de bezoeker op de pagina blijft. Houd de veldnamen en
// FORM_NAME gelijk aan die kopie, anders komt een inzending niet aan.
const FORM_NAME = "contact";

const encode = (data) => new URLSearchParams(data).toString();

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(new FormData(form)),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="contact-form__message is-success" role="status">
        <i className="bi bi-check-circle-fill mr-2" aria-hidden="true"></i>
        Bedankt voor uw bericht! Wij nemen zo snel mogelijk contact met u op.
      </div>
    );
  }

  const isSending = status === "sending";

  return (
    <form
      name={FORM_NAME}
      className="contact-form"
      onSubmit={handleSubmit}
      aria-label="Contactformulier"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      {/* Honeypot tegen spam: onzichtbaar voor bezoekers, bots vullen hem in. */}
      <p className="contact-form__honeypot" aria-hidden="true">
        <label>
          Niet invullen: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="columns">
        <div className="column">
          <div className="field">
            <label className="label" htmlFor="contact-name">
              Naam
            </label>
            <div className="control has-icons-left">
              <input
                id="contact-name"
                className="input"
                type="text"
                name="name"
                autoComplete="name"
                required
              />
              <span className="icon is-left" aria-hidden="true">
                <i className="bi bi-person"></i>
              </span>
            </div>
          </div>
        </div>
        <div className="column">
          <div className="field">
            <label className="label" htmlFor="contact-email">
              E-mailadres
            </label>
            <div className="control has-icons-left">
              <input
                id="contact-email"
                className="input"
                type="email"
                name="email"
                autoComplete="email"
                required
              />
              <span className="icon is-left" aria-hidden="true">
                <i className="bi bi-envelope"></i>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor="contact-message">
          Bericht
        </label>
        <div className="control">
          <textarea
            id="contact-message"
            className="textarea"
            name="message"
            rows={5}
            required
          ></textarea>
        </div>
      </div>

      {status === "error" && (
        <div className="contact-form__message is-error" role="alert">
          <i className="bi bi-exclamation-triangle-fill mr-2" aria-hidden="true"></i>
          Er ging iets mis bij het versturen. Probeer het later opnieuw of bel
          ons even.
        </div>
      )}

      <p className="contact-form__privacy">
        Wij gebruiken uw gegevens alleen om op uw bericht te reageren. Lees
        onze{" "}
        <a
          href="/docs/privacy-verklaring.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          privacyverklaring
        </a>
        .
      </p>

      <div className="has-text-centered">
        <button
          type="submit"
          className="button phone-cta-button contact-form__submit"
          disabled={isSending}
          aria-busy={isSending}
        >
          <span className="icon mr-2" aria-hidden="true">
            <i className={`bi ${isSending ? "bi-hourglass-split" : "bi-send-fill"}`}></i>
          </span>
          <span>{isSending ? "Versturen..." : "Verstuur bericht"}</span>
        </button>
      </div>
    </form>
  );
}
