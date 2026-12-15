import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import Home2 from "./Home2";
import Featured from "./Featured";
import wattcastShot from "../../Assets/Projects/wattcast.jpg";
import Stats from "./Stats";
import Reveal from "../Reveal";
import { useLang } from "../../i18n";

function Home() {
  const { lang, t } = useLang();
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Container className="home-content arc-hero">
          <Row className="align-items-center">
            <Col md={7} className="home-header">
              <Reveal>
                <div className="arc-hero-tags">
                  <span className="arc-tag arc-tag--violet">{t({ fr: "Data & IA", en: "Data & AI" })}</span>
                  <span className="arc-tag arc-tag--accent">
                    <span className="arc-dot" />
                    {t({ fr: "Disponible maintenant", en: "Available now" })}
                  </span>
                  <span className="arc-tag">
                    {t({ fr: "2 sem. entreprise / 1 sem. école", en: "2 wks company / 1 wk school" })}
                  </span>
                  <span className="arc-tag">Aix-en-Provence</span>
                </div>
              </Reveal>

              <Reveal delay={90}>
                <h1 className="arc-name">
                  <span>Louey</span>
                  <span className="arc-name-last">Barbirou.</span>
                </h1>
              </Reveal>

              <Reveal delay={150}>
                {lang === "fr" ? (
                  <p className="arc-role">
                    Étudiant en M1 Mastère Expert en IA à Ynov Aix, diplômé Bac+3 (titre RNCP
                    niveau 6), tout juste sorti d'un stage IA chez trITon et disponible tout de suite pour une alternance.
                    Ce que j'aime, c'est suivre un projet de la donnée brute jusqu'à la mise en production.
                  </p>
                ) : (
                  <p className="arc-role">
                    First-year Master's student in AI at Ynov Aix, with a Bachelor's-level degree
                    (RNCP level 6), fresh out of an AI internship at trITon and available right now for an apprenticeship.
                    I follow a product from the raw data all the way to production.
                  </p>
                )}
              </Reveal>

              <Reveal delay={210}>
                <div className="arc-actions">
                  <Link className="arc-btn arc-btn--primary" to="/project">
                    {t({ fr: "Voir mes projets", en: "See my projects" })}
                  </Link>
                  <Link className="arc-btn" to="/resume">
                    {t({ fr: "Mon CV", en: "My resume" })}
                  </Link>
                  <a
                    className="arc-btn"
                    href="mailto:louey.barbirou@ynov.com?subject=Alternance%20Data%20%2F%20IA"
                    aria-label={t({ fr: "M'écrire par e-mail", en: "Email me" })}
                  >
                    {t({ fr: "Me contacter", en: "Contact me" })}
                  </a>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <Stats />
              </Reveal>
            </Col>

            <Col md={5} className="arc-hero-visual" style={{ paddingBottom: 20 }}>
              <Reveal delay={180}>
                <figure className="hero-shot">
                  <img src={wattcastShot} alt={t({ fr: "Prévision WattCast comparée à celle de RTE", en: "WattCast forecast compared with RTE's" })} />
                  <figcaption>
                    {t({
                      fr: "WattCast : ma prévision de consommation électrique pour le 16 septembre 2026 (en bleu) face à celle de RTE (en orange).",
                      en: "WattCast: my electricity demand forecast for 16 September 2026 (blue) next to RTE's (orange).",
                    })}
                  </figcaption>
                </figure>
              </Reveal>
            </Col>
          </Row>
        </Container>
      </Container>
      <Featured />
      <Home2 />
    </section>
  );
}

export default Home;
