import React from "react";
import { useLang } from "../../i18n";

const STEPS = [
  {
    when: { fr: "2021 à 2026", en: "2021 to 2026" },
    what: { fr: "En cuisine", en: "In the kitchen" },
    text: {
      fr: "Commis, pizzaïolo, chef de cuisine, chez Paupiette Groupe, Junior's et Italian Trattoria. Des menus, des stocks, et des services à 400 couverts où il faut décider vite et ensemble.",
      en: "Commis, pizza cook, chef, at Paupiette Groupe, Junior's and Italian Trattoria. Menus, stock, and 400-cover services where you decide fast and as a team.",
    },
  },
  {
    when: { fr: "2022 à 2023", en: "2022 to 2023" },
    what: { fr: "Prépa ingénieur en Tunisie", en: "Engineering prep in Tunisia" },
    text: {
      fr: "Après un bac informatique, une classe préparatoire enseignée en anglais à la South Mediterranean University.",
      en: "After a computer science baccalaureate, a preparatory programme taught in English at South Mediterranean University.",
    },
  },
  {
    when: { fr: "2023", en: "2023" },
    what: { fr: "Novogel, à Sfax", en: "Novogel, in Sfax" },
    text: {
      fr: "Prévoir les besoins de réapprovisionnement à partir des ventes passées, pour réduire le gaspillage.",
      en: "Forecasting restocking needs from past sales, to cut waste.",
    },
  },
  {
    when: { fr: "2023 à 2026", en: "2023 to 2026" },
    what: { fr: "Bachelor IA et Data à Ynov Aix", en: "AI and Data Bachelor's at Ynov Aix" },
    text: {
      fr: "Titre RNCP niveau 6 de Concepteur Développeur d'Applications Numériques, obtenu en 2026. Au passage, un projet de détection de phishing proposé par Thales.",
      en: "RNCP level 6 title, Digital Application Designer and Developer, earned in 2026. Along the way, a phishing detection project set by Thales.",
    },
  },
  {
    when: { fr: "Avril à juillet 2026", en: "April to July 2026" },
    what: { fr: "Stage IA chez trITon", en: "AI internship at trITon" },
    text: {
      fr: "J'y ai développé VideoInsight, une application qui transcrit, traduit et double des vidéos.",
      en: "I built VideoInsight there, an application that transcribes, translates and dubs videos.",
    },
  },
  {
    when: { fr: "Aujourd'hui", en: "Today" },
    what: { fr: "Mastère Expert IA à Ynov Aix", en: "AI Master's at Ynov Aix" },
    text: {
      fr: "Première année, et une alternance à trouver en data ou en IA.",
      en: "First year, and looking for a data or AI apprenticeship.",
    },
  },
];

const SKILLS = [
  { name: { fr: "Langages", en: "Languages" }, items: "Python, R, Go, JavaScript, C#" },
  { name: { fr: "Modèles et analyse", en: "Models and analysis" }, items: "Pandas, NumPy, Scikit-learn, TensorFlow, PyTorch, Plotly, Jupyter" },
  { name: { fr: "Bases de données", en: "Databases" }, items: "PostgreSQL, DuckDB, MongoDB, Supabase" },
  { name: { fr: "Mise en ligne", en: "Shipping" }, items: "FastAPI, Streamlit, Docker, Git, Linux" },
  { name: { fr: "Au quotidien", en: "Day to day" }, items: "VS Code, Postman, Unity, Claude Code, Ollama" },
];

function About() {
  const { t } = useLang();
  return (
    <main className="wrap page about">
      <h1>{t({ fr: "Des cuisines à la data", en: "From kitchens to data" })}</h1>
      <p className="page-lead">
        {t({
          fr: "Ce qui me plaît, c'est de prendre des données brutes et d'en tirer quelque chose qui sert à quelqu'un. Et je ne m'arrête pas quand le code marche sur ma machine : est-ce que ça tiendra avec plus de monde, est-ce qu'un autre pourra le reprendre, est-ce que c'est protégé ?",
          en: "What I enjoy is taking raw data and turning it into something that helps someone. And I don't stop when the code works on my machine: will it hold with more people, can someone else take it over, is it protected?",
        })}
      </p>

      <ol className="steps">
        {STEPS.map((s) => (
          <li key={s.what.en}>
            <span className="steps-when">{t(s.when)}</span>
            <div>
              <h2>{t(s.what)}</h2>
              <p>{t(s.text)}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="about-title">{t({ fr: "Ce que j'utilise", en: "What I use" })}</h2>
      <dl className="skills">
        {SKILLS.map((s) => (
          <div key={s.name.en}>
            <dt>{t(s.name)}</dt>
            <dd>{s.items}</dd>
          </div>
        ))}
      </dl>

      <h2 className="about-title">{t({ fr: "Le reste du temps", en: "The rest of the time" })}</h2>
      <p>
        {t({
          fr: "Je cuisine toujours, pour le plaisir cette fois. Je fais du sport, je joue à des jeux de stratégie et je lis des articles de recherche en IA.",
          en: "I still cook, for fun this time. I do sports, play strategy games and read AI research papers.",
        })}
      </p>
    </main>
  );
}

export default About;
