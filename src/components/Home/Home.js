import React from "react";
import { Link } from "react-router-dom";
import Featured from "./Featured";
import profile from "../../Assets/profile.jpg";
import { useLang } from "../../i18n";

function Home() {
  const { t } = useLang();
  return (
    <>
      <header className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1>Louey Barbirou</h1>
            <p className="hero-lead">
              {t({
                fr: "Je construis des outils data et IA, de la donnée brute jusqu'à la mise en ligne.",
                en: "I build data and AI tools, from the raw data to the live product.",
              })}
            </p>
            <p>
              {t({
                fr: "J'ai aussi travaillé cinq ans en cuisine : commis, pizzaïolo, chef, avec les stocks à gérer et jusqu'à 400 couverts à sortir. Aujourd'hui je suis en M1 Expert IA à Ynov Aix, après un stage IA chez trITon.",
                en: "I also spent five years working in kitchens: commis, pizza cook, chef, with stock to manage and up to 400 covers to serve. Today I'm in the first year of an AI Master's at Ynov Aix, after an AI internship at trITon.",
              })}
            </p>
            <p className="hero-avail">
              {t({
                fr: "Je cherche une alternance, disponible maintenant : 2 semaines en entreprise, 1 semaine à l'école, autour d'Aix et Marseille.",
                en: "I'm looking for an apprenticeship, available now: 2 weeks at the company, 1 week at school, around Aix and Marseille.",
              })}
            </p>
            <div className="hero-actions">
              <a className="btn-main" href="mailto:louey.barbirou@ynov.com?subject=Alternance%20Data%20%2F%20IA">
                {t({ fr: "M'écrire", en: "Email me" })}
              </a>
              <Link className="btn-plain" to="/resume">{t({ fr: "Lire mon CV", en: "Read my resume" })}</Link>
            </div>
          </div>
          <img className="hero-photo" src={profile} alt={t({ fr: "Portrait de Louey Barbirou", en: "Portrait of Louey Barbirou" })} />
        </div>
      </header>
      <Featured />
    </>
  );
}

export default Home;
