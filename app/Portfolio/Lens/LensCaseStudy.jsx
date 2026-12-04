import CaseStudyBrief from "../components/CaseStudyBrief";


import styles from "./LensCaseStudy.module.scss";

const intro = [
  "Výsledovku lze číst jako tok tržeb nebo waterfall. Kliknutí na položku otevře její význam, dostupný rozpad a zdroj.",
  "Na hospodaření navazují tržby podle zemí, rozvaha, dluh a vlastnictví. Detail zůstává dostupný bez zahlcení hlavního přehledu.",
  "Rohlík a Avast používají stejnou strukturu, ale ukazují odlišné obchodní modely: rozvoz potravin a předplatné softwaru.",
  "U dat uvádím období a původ. Chybějící rozpad nepředstírám; historický Avast odděluju od dnešní skupiny Gen.",
];

function FeaturedResearch() {
  return <section className={styles.featured} aria-labelledby="lens-research-title">
    <div className={styles.featuredHeading}>
      <span>UKÁZKA V LENS</span>
      <h2 id="lens-research-title">Dvě firmy k prozkoumání.</h2>
      <p>Vyber firmu a vyzkoušej grafy přímo v aplikaci.</p>
    </div>
    <div className={styles.examples}>
      <a href="https://p-2-lens.vercel.app/cs-CZ/markets/rohlik" target="_blank" rel="noreferrer" className={styles.example}>
        <span>01 / Online potraviny</span><strong>Rohlik Group</strong>
        <p>Tržby podle zemí, náklady na prodej a distribuci, finanční dluh a vlastnictví. Audit IFRS 2025.</p>
        <div className={styles.visual} aria-hidden="true"><i/><i/><i/><b/><em/></div>
        <span className={styles.exampleAction}>Otevřít analýzu Rohlíku ↗</span>
      </a>
      <a href="https://p-2-lens.vercel.app/cs-CZ/markets/avast" target="_blank" rel="noreferrer" className={styles.example}>
        <span>02 / Kyberbezpečnost</span><strong>Avast</strong>
        <p>Opakované předplatné, hrubá marže, rozvaha a dluh. Historický profil samostatné firmy za rok 2021.</p>
        <div className={`${styles.visual} ${styles.avastVisual}`} aria-hidden="true"><i/><i/><i/><b/><em/></div>
        <span className={styles.exampleAction}>Otevřít historický profil ↗</span>
      </a>
    </div>
  </section>;
}

export default function LensCaseStudy() {
  return <CaseStudyBrief
    project="Lens"
    eyebrow="Vizualizace dat · 2026"
    description="Interaktivní pohled na hospodaření firmy. Od tržeb a nákladů přes dluh až k vlastnictví — s detailem a zdrojem přímo u čísel."
    introHeadings={["Výkazy jako srozumitelný postup", "Stejná forma, různé firmy"]}
    intro={intro}
    lead={<FeaturedResearch />}
    screens={{ light: [], dark: [] }}
    demoUrl="https://p-2-lens.vercel.app/cs-CZ/markets/rohlik"
    sourceUrl="https://github.com/DP8778/P-2_Lens"
    next={{ href: "/Portfolio/Typeface", label: "Další projekt: Typeface" }}
  />;
}
