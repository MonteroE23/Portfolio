import React from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage();

  const links = [
    { id: "about", label: t.nav.about },
    { id: "projects", label: t.nav.projects },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <span className="mono navbar__brand">EM.</span>
        <div className="navbar__right">
          <div className="navbar__links">
            {links.map(({ id, label }) => (
              <button
                key={id}
                className="navlink"
                onClick={() => scrollToId(id)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
          <button
            className="mono lang-toggle"
            onClick={toggleLang}
            type="button"
            aria-label="Cambiar idioma / Change language"
          >
            <span className={lang === "es" ? "lang-toggle__active" : ""}>ES</span>
            <span className="lang-toggle__sep">/</span>
            <span className={lang === "en" ? "lang-toggle__active" : ""}>EN</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
