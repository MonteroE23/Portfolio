import React from "react";
import { Mail, Phone, Github, ExternalLink } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { useLanguage } from "../i18n/LanguageContext.jsx";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="section">
      <Reveal>
        <p className="mono eyebrow">{t.contact.eyebrow}</p>
        <h2 className="section__title">{t.contact.title}</h2>
        <p className="section__intro">{t.contact.desc}</p>
      </Reveal>

      <Reveal delay={100}>
        <div className="contact-links">
          <a className="contact-pill" href="mailto:monteroedwin2304@gmail.com">
            <Mail size={16} color="#ff7a59" /> monteroedwin2304@gmail.com
          </a>
          <span className="contact-pill">
            <Phone size={16} color="#ff7a59" /> +506 8912-6527
          </span>
          <a
            className="contact-pill"
            href="https://github.com/Montero04"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={16} color="#ff7a59" /> github.com/Montero04{" "}
            <ExternalLink size={12} />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
