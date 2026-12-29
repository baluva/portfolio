import React from "react";
import { Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n";
import { ALL_PROJECTS, renderCard } from "../Projects/Projects";
import Reveal from "../Reveal";

// Les trois projets mis en avant sur l'accueil, repérés par leur dépôt.
const FEATURED = ["baluva/smartstock", "baluva/resistome", "baluva/wattcast"];

function Featured() {
  const { t } = useLang();
  const projects = FEATURED.map((repo) =>
    ALL_PROJECTS.find((p) => p.ghLink && p.ghLink.endsWith(repo))
  ).filter(Boolean);

  return (
    <Container fluid className="home-featured">
      <Container>
        <Reveal>
          <h1 className="project-heading arc-underline">
            {t({ fr: "Par où commencer", en: "Where to start" })}
          </h1>
        </Reveal>
        <p className="home-featured-sub">
          {t({
            fr: "Une réserve de restaurant qui se compte toute seule, un outil pour choisir un antibiotique avant la réponse du labo, un modèle en production comparé à RTE.",
            en: "A restaurant pantry that counts itself, a tool to choose an antibiotic before the lab answers, a production model benchmarked against RTE.",
          })}
        </p>
        <Row style={{ justifyContent: "center" }}>{projects.map((p, i) => renderCard(p, t, i))}</Row>
        <div className="home-featured-more">
          <Link className="arc-btn arc-btn--primary" to="/project">
            {t({
              fr: `Voir les ${ALL_PROJECTS.length} projets`,
              en: `See all ${ALL_PROJECTS.length} projects`,
            })}
          </Link>
        </div>
      </Container>
    </Container>
  );
}

export default Featured;
