import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useLang } from "../i18n";

// Captures en grand : flèches du clavier, Échap pour fermer.
function Lightbox({ images, index, onChange, onClose }) {
  const { t } = useLang();
  const closeRef = useRef(null);
  const n = images.length;

  useEffect(() => {
    const before = document.activeElement;
    if (closeRef.current) closeRef.current.focus();
    return () => before && before.focus && before.focus();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % n);
      if (e.key === "ArrowLeft") onChange((index - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, n, onChange, onClose]);

  const img = images[index];
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={t(img.caption)} onClick={onClose}>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={img.src} alt={t(img.caption)} />
        <figcaption>
          <span>{t(img.caption)}</span>
          <div className="lightbox-nav">
            {n > 1 && (
              <>
                <button type="button" onClick={() => onChange((index - 1 + n) % n)}>{t({ fr: "Précédente", en: "Previous" })}</button>
                <button type="button" onClick={() => onChange((index + 1) % n)}>{t({ fr: "Suivante", en: "Next" })}</button>
              </>
            )}
            <button type="button" ref={closeRef} onClick={onClose}>{t({ fr: "Fermer", en: "Close" })}</button>
          </div>
        </figcaption>
      </figure>
    </div>,
    document.body
  );
}

export default Lightbox;
