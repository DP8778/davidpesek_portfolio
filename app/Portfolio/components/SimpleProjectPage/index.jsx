"use client";
import { useEffect, useRef, useState } from "react";
import usePortfolioTheme from "../../../usePortfolioTheme";
import { Localized, Text } from "../../../i18n/Text";
import ProjectHeader from "../ProjectHeader";
import styles from "./SimpleProjectPage.module.scss";

export default function SimpleProjectPage({ project, paragraphs, images = [], demoUrl, profiles, sourceUrl, next, heroVisual, children, demoLabel = "Vyzkoušet demo", meta = "UX/UI · Front-end · 2026" }) {
  const [theme, toggleTheme] = usePortfolioTheme();
  const [viewer, setViewer] = useState(null);
  const dialogRef = useRef(null);
  const opener = useRef(null);
  useEffect(() => {
    if (!viewer) return undefined;
    const dialog = dialogRef.current;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = overflow;
      opener.current?.focus({ preventScroll: true });
    };
  }, [viewer]);
  const screenshot = (image, index) => <figure key={image.src}>
    <Localized as="button" className={styles.imageButton} type="button" aria-label={`Zvětšit: ${image.caption}`} onClick={event => { opener.current = event.currentTarget; setViewer(image); }}>
      <Localized as="img" src={image.src} alt={image.alt} width={image.width} height={image.height} loading={index === 0 ? "eager" : "lazy"} decoding="async" />
    </Localized>
    <figcaption><Text>{image.caption}</Text><span aria-hidden="true">↗</span></figcaption>
  </figure>;
  return <div className={styles.page} data-theme={theme}>
    <Localized as="a" className={styles.skipLink} href="#project-content"><Text>Přeskočit na obsah</Text></Localized>
    <ProjectHeader title={project} theme={theme} onToggle={toggleTheme} />
    <main id="project-content" className={styles.content}>
      <header className={styles.intro}>
        <div className={styles.headingRow}><h1>{project}</h1>
          <div className={profiles ? styles.profileActions : styles.actions}>
            {profiles ? profiles.map(({ label, href }) => <Localized key={href} as="a" className={styles.source} href={href} target="_blank" rel="noreferrer"><Text>{label}</Text> <span aria-hidden="true">↗</span></Localized>) : <Localized as="a" className={styles.demo} href={demoUrl} target="_blank" rel="noreferrer"><Text>{demoLabel}</Text></Localized>}
            {sourceUrl && <Localized as="a" className={styles.source} href={sourceUrl} target="_blank" rel="noreferrer"><Text>Zdrojový kód</Text></Localized>}
          </div>
        </div>
        <div className={styles.paragraphs}>{paragraphs.map(paragraph => <p key={paragraph}><Text>{paragraph}</Text></p>)}</div>
      </header>
      {images.length > 0 && <Localized as="section" className={styles.gallery} aria-label="Ukázky projektu">
        {images[0] && screenshot(images[0], 0)}
        <div className={styles.thumbnails}>{images.slice(1).map((image, index) => screenshot(image, index + 1))}</div>
      </Localized>}
      {heroVisual}
      {children}
      <footer className={styles.footer}><span><Text>{meta}</Text></span><Localized as="a" href={next.href}><Text>{next.label}</Text> ↗</Localized></footer>
    </main>
    {viewer && <Localized as="dialog" ref={dialogRef} className={styles.viewer} aria-label={viewer.caption}
      onCancel={event => { event.preventDefault(); setViewer(null); }}
      onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setViewer(null); } }}>
      <header><p><Text>{viewer.caption}</Text></p><button autoFocus type="button" onClick={() => setViewer(null)}><Text>Zavřít ×</Text></button></header>
      <div className={styles.viewerImage}><Localized as="img" src={viewer.src} alt={viewer.alt} width={viewer.width} height={viewer.height} /></div>
    </Localized>}
  </div>;
}
