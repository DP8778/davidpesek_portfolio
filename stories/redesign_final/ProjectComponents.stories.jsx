import usePortfolioTheme from "../../app/usePortfolioTheme";
import ProjectHeader from "../../app/Portfolio/components/ProjectHeader";
import { HeroProjectGallery } from "../../app/Portfolio/components/ProjectCards";
import TypefacePreview from "../../app/Portfolio/components/TypefacePreview";
import TypefaceIdentity from "../../app/Portfolio/Typeface/TypefaceIdentity";
import { WorkshopScreens, WorkshopDecisions } from "../../app/Portfolio/Kera-Natur/WorkshopSections";
import { digitalCallProject } from "../../app/Portfolio/digitalCallProject";
import ArchiveLanguageNav from "../../app/i18n/ArchiveLanguageNav";
import Loading from "../../app/loading";
import shell from "../../app/Portfolio/components/VisualProjectShell/VisualProjectShell.module.scss";
import { finalPreview, fixedPalette } from "./preview";

export default { ...finalPreview, title: "Redesign finál/Komponenty/Projekty", id: "redesign-final-project-components" };

// The same token scope as the project pages. No styles are copied into stories.
function ProjectFrame({ children, inset = true }) {
  const [theme, toggleTheme] = usePortfolioTheme();
  return <div className={shell.page + (theme === "dark" ? " " + shell.dark : "")} data-theme={theme}>
    <div className={inset ? shell.content : undefined}>{children(theme, toggleTheme)}</div>
  </div>;
}

export const Header = { name: "Hlavička · návrat, jazyk, režim a demo", render: () =>
  <ProjectFrame inset={false}>{(theme, toggle) => <ProjectHeader title="Digital Call" theme={theme} onToggle={toggle} demoUrl={digitalCallProject.demoUrl} />}</ProjectFrame> };
export const Carousel = { name: "Karusel · přepnutí a časovač", render: () =>
  <ProjectFrame>{theme => <div style={{ maxWidth: 820, margin: "0 auto", padding: "96px 24px 32px", background: "#181819" }}><HeroProjectGallery theme={theme} variant="interactive" /></div>}</ProjectFrame> };
export const Screens = { name: "Galerie · snímky a zvětšení", render: () => <ProjectFrame>{() => <WorkshopScreens />}</ProjectFrame> };
export const Decisions = { name: "Návrhová rozhodnutí", render: () => <ProjectFrame>{() => <WorkshopDecisions />}</ProjectFrame> };
export const Motion = { name: "Typeface · pohyblivý náhled", render: () => <ProjectFrame>{() => <TypefacePreview hero />}</ProjectFrame> };
export const Identity = { name: "Typeface · vizuální identita", render: () => <ProjectFrame>{() => <TypefaceIdentity />}</ProjectFrame> };
export const ArchiveNav = { argTypes: fixedPalette, name: "Navigace archivu", render: () => <ArchiveLanguageNav /> };
export const LoadingPage = { argTypes: fixedPalette, name: "Načítání stránky", render: () => <Loading /> };
