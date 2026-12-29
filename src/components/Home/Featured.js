import React from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n";
import { ALL_PROJECTS } from "../Projects/Projects";
import ProjectCard from "../Projects/ProjectCards";

// Les trois projets mis en avant sur l'accueil, repérés par leur dépôt.
const FEATURED = ["baluva/romaine", "baluva/resistome", "baluva/wattcast"];

function Featured() {
  const { t } = useLang();
  const projects = FEATURED.map((repo) =>
    ALL_PROJECTS.find((p) => p.ghLink && p.ghLink.endsWith(repo))
  ).filter(Boolean);

  return (
    <section className="wrap featured">
      <h2>{t({ fr: "Trois projets pour commencer", en: "Three projects to start with" })}</h2>
      {projects.map((p) => <ProjectCard key={p.title.en} project={p} large />)}
      <Link className="btn-main" to="/project">
        {t({ fr: `Voir les ${ALL_PROJECTS.length} projets`, en: `See all ${ALL_PROJECTS.length} projects` })}
      </Link>
    </section>
  );
}

export default Featured;
