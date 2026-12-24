import SimpleProjectPage from "../components/SimpleProjectPage";

import { lensProfiles } from "../lensProject";

const paragraphs = [
  "V Lens jsem zpracoval hospodaření dvou firem. Profil Rohlíku vysvětluje, proč firma i přes růst tržeb skončila ve ztrátě. Profil Avastu ukazuje, jak fungoval jeho model předplatného před spojením se společností NortonLifeLock.",
  "Navrhl jsem rozhraní a vytvořil funkční front-end v Next.js. Soustředil jsem se na čitelné grafy a návaznost informací, aby uživatel u jednotlivých údajů našel potřebný kontext i jejich zdroj.",
];
const images = [
  { src: "/lens/2026-12/overview.webp", width: 1955, height: 980, caption: "Přehled firmy a tok tržeb.", alt: "Lens: tmavý souhrn hospodaření Rohlíku a graf toku tržeb" },
  { src: "/lens/2026-12/revenue.webp", width: 1955, height: 740, caption: "Vývoj tržeb a země.", alt: "Lens: vývoj tržeb a jejich rozdělení podle zemí" },
  { src: "/lens/2026-12/balance.webp", width: 1955, height: 700, caption: "Aktiva a financování.", alt: "Lens: aktiva, závazky a vlastní kapitál" },
  { src: "/lens/2026-12/debt.webp", width: 1955, height: 365, caption: "Vývoj finančního dluhu.", alt: "Lens: porovnání půjček a leasingů v jednotlivých letech" },
];
export default function LensCaseStudy() {
  return <SimpleProjectPage project="Lens" paragraphs={paragraphs} images={images}
    profiles={lensProfiles}
    sourceUrl="https://github.com/DP8778/P-2_Lens"
    next={{ href: "/Portfolio/Typeface", label: "Další projekt: Typeface" }} />;
}
