"use client";

import { useState } from "react";
import { ctaButton } from "@/app/lib/ui";
import Icon from "@/app/components/Icon";

// Netlify Forms: Netlify herkent het formulier bij het deployen aan de
// statische kopie in public/__forms.html. Hier versturen we via fetch naar
// dat bestand, zodat de bezoeker op de pagina blijft. Houd de veldnamen en
// FORM_NAME gelijk aan die kopie, anders komt een inzending niet aan.
const FORM_NAME = "contact";

const encode = (data) => new URLSearchParams(data).toString();

const labelClass =
  "mb-2 block font-display font-medium tracking-[0.02em] text-ink-strong uppercase";

const fieldClass =
  "w-full rounded-lg border border-line bg-white px-[calc(0.75em-1px)] py-[calc(0.5em-1px)] text-ink-strong transition-[border-color,box-shadow] hover:border-[hsl(221_14%_71%)] focus:border-brand focus:ring-3 focus:ring-brand/20 focus:outline-none";

const messageClass =
  "mb-4 rounded-md border-l-4 px-4 py-3 text-left font-semibold";

// Invoerveld met icoon links; het icoon kleurt mee bij focus (peer).
function IconInput({ icon, ...props }) {
  return (
    <div className="relative">
      <input className={`peer h-10 pl-10! ${fieldClass}`} {...props} />
      <span
        className="pointer-events-none absolute top-0 left-0 z-4 flex size-10 items-center justify-center text-line peer-focus:text-brand"
        aria-hidden="true"
      >
        <Icon name={icon} />
      </span>
    </div>
  );
}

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
      <div
        className={`${messageClass} border-[#1f9d55] bg-[#e8f6ee] px-6! py-5! text-[#0b5a2e]`}
        role="status"
      >
        <Icon name="check-circle-fill" className="mr-2" />
        Bedankt voor uw bericht! Wij nemen zo snel mogelijk contact met u op.
      </div>
    );
  }

  const isSending = status === "sending";

  return (
    <form
      name={FORM_NAME}
      className="relative rounded-xl bg-white p-8 text-left shadow-card max-[480px]:p-5"
      onSubmit={handleSubmit}
      aria-label="Contactformulier"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      {/* Honeypot tegen spam: buiten beeld (niet display:none), bots vullen hem in. */}
      <p className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Niet invullen: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="mb-3 grid gap-x-6 gap-y-3 md:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="contact-name">
            Naam
          </label>
          <IconInput
            id="contact-name"
            icon="person"
            type="text"
            name="name"
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="contact-email">
            E-mailadres
          </label>
          <IconInput
            id="contact-email"
            icon="envelope"
            type="email"
            name="email"
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="mb-3">
        <label className={labelClass} htmlFor="contact-message">
          Bericht
        </label>
        <textarea
          id="contact-message"
          className={`block min-h-32 resize-y ${fieldClass}`}
          name="message"
          rows={5}
          required
        ></textarea>
      </div>

      {status === "error" && (
        <div
          className={`${messageClass} border-[#d64545] bg-[#fdecec] text-[#8a1c1c]`}
          role="alert"
        >
          <Icon name="exclamation-triangle-fill" className="mr-2" />
          Er ging iets mis bij het versturen. Probeer het later opnieuw of bel
          ons even.
        </div>
      )}

      <p className="mt-2 mb-6 text-sm text-[#4a4a4a]">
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

      <div className="text-center">
        <button
          type="submit"
          className={`${ctaButton} text-xl disabled:translate-none disabled:cursor-wait disabled:opacity-70 max-[480px]:w-full`}
          disabled={isSending}
          aria-busy={isSending}
        >
          <Icon name={isSending ? "hourglass-split" : "send-fill"} />
          <span>{isSending ? "Versturen..." : "Verstuur bericht"}</span>
        </button>
      </div>
    </form>
  );
}
