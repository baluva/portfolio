import React from "react";
import { useLang } from "../i18n";

function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="wrap">
        <h2>{t({ fr: "Une alternance à pourvoir ? Parlons-en.", en: "Hiring an apprentice? Let's talk." })}</h2>
        <p className="footer-direct">
          <a href="mailto:louey.barbirou@ynov.com?subject=Alternance%20Data%20%2F%20IA">louey.barbirou@ynov.com</a>
          <a href="tel:+33628832447">{t({ fr: "06 28 83 24 47", en: "+33 6 28 83 24 47" })}</a>
        </p>
        <p className="footer-links">
          <a href="https://github.com/baluva" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/louey-barbirou-2b97a828b/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://huggingface.co/louey9999" target="_blank" rel="noopener noreferrer">Hugging Face</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
