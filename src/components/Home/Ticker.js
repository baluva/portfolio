import React from "react";
import { useLang } from "../../i18n";

// Bandeau défilant : les résultats réels des projets, pas des slogans.
const ITEMS = [
  { fr: "SmartStock · deux fois moins de ruptures en simulation", en: "SmartStock · half the stockouts in simulation" },
  { fr: "WattCast · 1,90 % d'erreur contre 1,97 % pour RTE", en: "WattCast · 1.90% error vs 1.97% for RTE" },
  { fr: "Résistome · données OMS de 109 pays", en: "Résistome · WHO data from 109 countries" },
  { fr: "Code Route TN · 11 805 questions en ligne", en: "Code Route TN · 11,805 questions live" },
  { fr: "Olist · 99 441 commandes analysées", en: "Olist · 99,441 orders analysed" },
  { fr: "SupplyPulse · 180 000 commandes, 54,8 % livrées en retard", en: "SupplyPulse · 180,000 orders, 54.8% shipped late" },
  { fr: "Company SQL Agents · serveur MCP + 4 agents", en: "Company SQL Agents · MCP server + 4 agents" },
  { fr: "Titre RNCP niveau 6 obtenu", en: "RNCP level 6 title earned" },
];

function Ticker() {
  const { t } = useLang();
  const row = ITEMS.map((it, i) => (
    <span className="arc-ticker-item" key={i}>
      {t(it)}
    </span>
  ));
  return (
    <div className="arc-ticker" aria-label={t({ fr: "Résultats des projets", en: "Project results" })}>
      <div className="arc-ticker-track">
        <div className="arc-ticker-row">{row}</div>
        <div className="arc-ticker-row" aria-hidden="true">{row}</div>
      </div>
    </div>
  );
}

export default Ticker;
