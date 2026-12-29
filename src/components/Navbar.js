import React from "react";
import { NavLink } from "react-router-dom";
import { useLang, LangSwitch } from "../i18n";

function NavBar() {
  const { t } = useLang();
  return (
    <nav className="nav-bar" aria-label={t({ fr: "Navigation principale", en: "Main navigation" })}>
      <div className="wrap">
        <NavLink to="/" end className="nav-name">Louey Barbirou</NavLink>
        <div className="nav-pages">
          <NavLink to="/project">{t({ fr: "Projets", en: "Projects" })}</NavLink>
          <NavLink to="/about">{t({ fr: "Parcours", en: "About" })}</NavLink>
          <NavLink to="/resume">{t({ fr: "CV", en: "Resume" })}</NavLink>
        </div>
        <LangSwitch />
      </div>
    </nav>
  );
}

export default NavBar;
