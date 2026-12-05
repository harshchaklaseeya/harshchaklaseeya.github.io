"use client";

import PrintResumeButton from "@/components/PrintResumeButton";
import { EMAIL, LOCATION, PHONE } from "@/data/portfolio";

export default function ContactSection() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <header className="section-head">
        <h2 id="contact-title" className="section-title">
          Get in touch.
        </h2>
      </header>
      <div className="section-body">
        <p className="contact-sub">
          Based in {LOCATION} · {PHONE}
        </p>

        <div className="contact-actions">
          <a className="button button--primary" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <a className="button" href={`tel:${PHONE.replace(/\s+/g, "")}`}>
            Call {PHONE}
          </a>
          <PrintResumeButton className="button" label="Print resume" />
        </div>
      </div>
    </section>
  );
}
