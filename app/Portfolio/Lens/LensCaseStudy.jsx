import CaseStudyBrief from "../components/CaseStudyBrief";
import captures from "../../../public/lens/2026-10/captures.json";

import styles from "./LensCaseStudy.module.scss";

const intro = [
  "Začínám výsledovkou. Člověk si může vybrat, jestli chce sledovat tok od tržeb k výsledku, nebo postupné změny ve waterfall grafu. Obě zobrazení pracují se stejnými auditovanými částkami. Po výběru položky ukážu její význam, dostupný rozpad a zdroj.",
  "Rohlík je příklad provozu, kde růst tržeb sám o sobě nestačí. Na jedné stránce navazuje rozdělení tržeb podle zemí, rozvaha, dluh a datované vlastnictví. Vedle finančního dluhu uvádím i další závazky, aby člověk nezaměnil půjčky za všechno, co firma dluží.",
  "Stejnou strukturu jsem použil pro Avast. Údaje samostatné firmy z roku 2021 výslovně odděluju od dnešní značky ve skupině Gen. U předplacených služeb vysvětluju, proč jsou v rozvaze závazkem, ale ne půjčkou.",
  "Jiné firmy potřebují jiný detail. U AMD porovnávám velikost segmentů s jejich růstem; u The Trade Desk odděluju tržby platformy od částky, kterou přes ni utratí klienti. V grafech proto spojuju částky s měřítkem, obdobím a dohledatelným výkazem.",
];

function FeaturedResearch() {
  return <section className={styles.featured} aria-labelledby="lens-research-title">
    <div className={styles.featuredHeading}>
      <span>UKÁZKA V LENS</span>
      <h2 id="lens-research-title">Jedna forma. Dva odlišné obchodní modely.</h2>
      <p>Interaktivní analýza od výsledovky přes rozvahu k vlastnictví. Graf vysvětluje jednotlivé položky a ukazuje, které údaje jsou doložené.</p>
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

function lensScreens(theme) {
  const image = key => {
    const { src, imageWidth, imageHeight } = captures.screens[theme][key];
    return { src, imageWidth, imageHeight };
  };
  return [
    {
      id: "interaction", label: "Zdroje tržeb AMD",
      caption: "Datová centra tvoří největší část tržeb. Největší přírůstek za zobrazený rok ale přinesla divize Client and Gaming.",
      alt: "Rozdělení tržeb AMD za fiskální rok 2025 mezi datová centra, Client and Gaming a vestavné systémy.",
      desktop: image("revenue"), mobile: image("mobile"),
    },
    {
      id: "interaction-market", label: "AMD a konkurence",
      caption: "Podíly AMD, NVIDIA a Intelu vycházejí z odhadu počtu dodaných karet pro stolní PC za jedno čtvrtletí.",
      alt: "Graf odhadovaných podílů tří výrobců na dodávkách samostatných grafických karet pro stolní PC.",
      desktop: image("market"), mobile: image("marketMobile"),
    },
    {
      id: "ttd", label: "The Trade Desk",
      caption: "Délka pruhů umožňuje v každém roce porovnat útratu klientů za reklamu s tržbami samotné platformy.",
      alt: "Dvojice pruhů pro každý ze tří let ukazuje útratu klientů a tržby The Trade Desk na společné stupnici.",
      desktop: image("ttdEconomics"), mobile: image("ttdEconomicsMobile"),
      demo: { href: "https://p-2-lens.vercel.app/cs-CZ/assets/twelvedata%3AXNGM%3ATTD", label: "Otevřít The Trade Desk v Lens" },
    },
  ];
}

export default function LensCaseStudy() {
  return <CaseStudyBrief
    project="Lens"
    eyebrow="Vizualizace dat · 2026"
    description="Navrhl jsem způsob, jak v jedné firmě číst tržby, náklady, dluh a zdroje. Interaktivní grafy dávají číslům kontext a nechávají člověka prozkoumat detail."
    introHeadings={["Výkazy jako srozumitelný postup", "Stejná forma, různé firmy"]}
    intro={intro}
    lead={<FeaturedResearch />}
    screens={{ light: lensScreens("light"), dark: lensScreens("dark") }}
    demoUrl="https://p-2-lens.vercel.app/cs-CZ/markets/rohlik"
    sourceUrl="https://github.com/DP8778/P-2_Lens"
    next={{ href: "/Portfolio/Typeface", label: "Další projekt: Typeface" }}
  />;
}
