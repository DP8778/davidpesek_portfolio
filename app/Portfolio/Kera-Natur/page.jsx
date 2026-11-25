import { WorkshopDecisions, WorkshopScreens } from "./WorkshopSections";
import { keraNaturProject } from "../keraNaturProject";
import VisualProjectShell, { ProjectScreenshots } from "../components/VisualProjectShell";
import { Text as I18nText, Localized as I18nElement } from "../../i18n/Text";

export const metadata = {
  title: "Kera Natur — komerční prezentační web | David Pešek",
  description: "Web keramické dílny Kera Natur: přehled výrobků, zakázková tvorba, kurzy, ceník a kontakt v responzivním návrhu.",
};

export default function KeraNaturPage() {
  return <VisualProjectShell project={keraNaturProject} label="Komerční prezentační web" headline="Web pro výrobky, zakázky a kurzy." intro="Navrhl a postavil jsem web keramické dílny. Výrobky a kurzy mají vlastní stránky; zakázková tvorba vede k přímé domluvě.">
    <WorkshopScreens />
    <WorkshopDecisions />
    <ProjectScreenshots title="Výrobky ve vlastním přehledu." images={[
      { src: "/kera-natur/2026-10/products-desktop.webp", width: 1440, height: 960, alt: "Stránka keramických výrobků Kera Natur s kategoriemi a fotografiemi", caption: "Produktová stránka pokračuje od úvodní nabídky ke konkrétním kategoriím výrobků." },
    ]} />
    <details style={{ color: "var(--text-soft)", lineHeight: 1.6, marginTop: 32 }}>
      <summary><I18nText>Rozsah a podklady</I18nText></summary>
      <p><I18nText>Prezentační web s přímým kontaktem; neobsahuje e-shop ani rezervace. Moje role nezahrnuje autorství loga a fotografií. </I18nText><I18nElement as="a" href="https://github.com/DP8778/davidpesek_portfolio/blob/main/app/Portfolio/Kera-Natur/CAPTURE_NOTES.md" target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}><I18nText>Původ snímků ↗</I18nText></I18nElement></p>
    </details>
  </VisualProjectShell>;
}
