import { ProjectDecisions, ProjectScreenshots } from "../components/VisualProjectShell";

export function WorkshopScreens() {
  return <ProjectScreenshots title="Úvod, který představí dílnu i nabídku." images={[
      { src: "/kera-natur/2026-10/home-desktop.webp", width: 1440, height: 960, alt: "Úvodní stránka Kera Natur s fotografiemi keramiky, zvířat a odkazy na výrobky a kurzy", caption: "Desktop: představení dílny, fotografie a dvě hlavní cesty do nabídky." },
      { src: "/kera-natur/2026-10/home-mobile.webp", width: 390, height: 844, alt: "Mobilní podoba úvodní stránky Kera Natur", caption: "Mobil: stejná nabídka v přehledném sloupci." },
    ]} />;
}

export function WorkshopDecisions() {
  return <ProjectDecisions title="Přehledná nabídka, konkrétní další krok." items={[
      { title: "Rozdělit různé potřeby.", text: "Výrobky a kurzy mají samostatné stránky. U zakázkové tvorby web vede k přímé domluvě." },
      { title: "Ukázat skutečnou práci.", text: "Fotografie výrobků a prostředí doplňuje přírodní paleta a ilustrace. Vizuální návrh navazuje na řemeslný charakter dílny." },
      { title: "Usnadnit přímou domluvu.", text: "Z hlavní navigace lze projít výrobky, ceník a kontakty. Objednávky i kurzy se domlouvají telefonem nebo e-mailem." },
    ]} />;
}
