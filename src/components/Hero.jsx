import React from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useTyping } from "../hooks/useTyping.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  const { t } = useLanguage();
  const typed = useTyping(t.hero.roles);

  return (
    <header className="hero">
      <div className="hero__blob hero__blob--one" aria-hidden="true" />
      <div className="hero__blob hero__blob--two" aria-hidden="true" />

      <div className="hero__content">
        <p className="mono hero__eyebrow">{t.hero.eyebrow}</p>
        <h1 className="hero__name">Edwin Montero Calvo</h1>
        <div className="mono hero__typed">
          {typed}
          <span className="hero__cursor">_</span>
        </div>
        <p className="hero__desc">{t.hero.desc}</p>
        <div className="hero__ctas">
          <button className="btn btn--primary" onClick={() => scrollToId("projects")} type="button">
            {t.hero.ctaPrimary} <ArrowRight size={16} />
          </button>
          <button className="btn btn--ghost" onClick={() => scrollToId("contact")} type="button">
            {t.hero.ctaSecondary}
          </button>
        </div>
      </div>

      <button
        className="hero__scroll-hint"
        onClick={() => scrollToId("about")}
        aria-label="Ir a la siguiente sección"
        type="button"
      >
        <ChevronDown size={22} />
      </button>
    </header>
  );
}
