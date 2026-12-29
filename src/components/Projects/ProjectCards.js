import React, { useState } from "react";
import { useLang } from "../../i18n";
import Lightbox from "../Lightbox";
import { relativeTime, fetchLiveCommits, repoFromLink, activityFor } from "./activity";

// Un projet : la capture, l'histoire, les liens.
// large = version accueil (image à côté du texte, histoire entière).
function ProjectCard({ project: p, large = false }) {
  const { t, lang } = useLang();
  const repo = repoFromLink(p.ghLink);
  const activity = activityFor(repo);
  const [commits, setCommits] = useState(activity ? activity.commits : []);
  const [open, setOpen] = useState(false);
  const [shot, setShot] = useState(null);
  const images = p.gallery && p.gallery.length ? p.gallery : [{ src: p.imgPath, caption: p.title }];
  const lastUpdate = commits[0] ? commits[0].date : null;

  const toggle = async () => {
    const next = !open;
    setOpen(next);
    if (next && repo) {
      const live = await fetchLiveCommits(repo);
      if (live) setCommits(live);
    }
  };

  const host = p.ghLink && p.ghLink.includes("gitlab") ? "GitLab" : "GitHub";

  return (
    <article className={`project${large ? " project--large" : ""}`}>
      <div className="project-media">
        <button type="button" className="project-shot" onClick={() => setShot(0)}
          aria-label={t({ fr: `Agrandir la capture de ${t(p.title)}`, en: `Enlarge the ${t(p.title)} screenshot` })}>
          <img src={p.imgPath} alt="" loading={large ? "eager" : "lazy"} />
        </button>
        {large && images.length > 1 && (
          <div className="project-thumbs">
            {images.map((g, i) => (
              <button key={g.src} type="button" onClick={() => setShot(i)} aria-label={t(g.caption)}>
                <img src={g.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="project-text">
        <h3>{t(p.title)}</h3>
        {p.sub && <p className="project-sub">{t(p.sub)}</p>}
        <p className={`project-story${open || large ? "" : " is-short"}`}>{t(p.description)}</p>

        <div className="project-links">
          {p.demoLink && (
            <a href={p.demoLink} target="_blank" rel="noreferrer">
              {p.live ? t({ fr: "Ouvrir le site", en: "Open the site" }) : t({ fr: "Voir la démo", en: "See the demo" })}
            </a>
          )}
          {p.ghLink && (
            <a href={p.ghLink} target="_blank" rel="noreferrer">{t({ fr: `Code sur ${host}`, en: `Code on ${host}` })}</a>
          )}
          <button type="button" aria-expanded={open} onClick={toggle}>
            {open
              ? t({ fr: "Réduire", en: "Show less" })
              : large
              ? t({ fr: "Sources et historique", en: "Sources and history" })
              : t({ fr: "Lire la suite", en: "Read more" })}
          </button>
        </div>

        {open && (
          <div className="project-more">
            {p.sources && p.sources.length > 0 && (
              <>
                <h4>{t({ fr: "D'où viennent les données", en: "Where the data comes from" })}</h4>
                <ul>
                  {p.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noreferrer">{t(s.label)}</a>
                      {s.note && <> ({t(s.note)})</>}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {commits.length > 0 && (
              <>
                <h4>{t({ fr: "Dernières modifications", en: "Latest changes" })}</h4>
                <ul>
                  {commits.map((c) => (
                    <li key={c.sha}>
                      <a href={c.url} target="_blank" rel="noreferrer">{c.message}</a>{" "}
                      <span>{relativeTime(c.date, lang)}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}

        {lastUpdate && !large && (
          <p className="project-date" title={new Date(lastUpdate).toLocaleString(lang)}>
            {t({ fr: "Modifié ", en: "Updated " })}{relativeTime(lastUpdate, lang)}
          </p>
        )}
      </div>

      {shot !== null && (
        <Lightbox images={images} index={shot} onChange={setShot} onClose={() => setShot(null)} />
      )}
    </article>
  );
}

export default ProjectCard;
