import React from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <span className="mono footer__text">{t.footer}</span>
    </footer>
  );
}
