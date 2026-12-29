import React, { useState, useEffect } from "react";
import pdfFr from "../../Assets/CV_Louey_Barbirou.pdf";
import pdfEn from "../../Assets/CV_Louey_Barbirou_EN.pdf";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { useLang } from "../../i18n";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const FILES = { fr: pdfFr, en: pdfEn };
const pageWidth = () => Math.min(900, document.documentElement.clientWidth - 40);

function ResumeNew() {
  const [width, setWidth] = useState(pageWidth);
  const [numPages, setNumPages] = useState(1);
  const { lang, t } = useLang();

  useEffect(() => {
    const onResize = () => setWidth(pageWidth());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <main className="wrap page resume">
      <div className="resume-head">
        <h1>{t({ fr: "Mon CV", en: "My resume" })}</h1>
        <a className="btn-main" href={FILES[lang]} target="_blank" rel="noreferrer">
          {t({ fr: "Télécharger le PDF", en: "Download the PDF" })}
        </a>
      </div>
      <Document key={lang} file={FILES[lang]} onLoadSuccess={(d) => setNumPages(d.numPages)}>
        {Array.from({ length: numPages }, (_, i) => (
          <Page key={i} pageNumber={i + 1} width={width} renderTextLayer={false} className="resume-page" />
        ))}
      </Document>
    </main>
  );
}

export default ResumeNew;
