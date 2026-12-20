import TypefaceIdentity from "./TypefaceIdentity";
import { typefaceProject } from "../typefaceProject";
import TypefacePreview from "../components/TypefacePreview";
import { ProjectScreenshots } from "../components/VisualProjectShell";
import SimpleProjectPage from "../components/SimpleProjectPage";

export const metadata = {
  title: "Typeface — logo, vizuální identita a web | David Pešek",
  description: "Autorské logo a branding Typeface od typografie a symbolů po responzivní web a pohyb. Vizuální studie Davida Peška.",
};

export default function TypefacePage() {
  return <SimpleProjectPage
    project={typefaceProject.title}
    demoUrl={typefaceProject.demoUrl}
    sourceUrl={typefaceProject.sourceUrl}
    paragraphs={[
  "Typeface je vizuální identita a web grafického studia. Základem je vlastní logo, výrazná typografie a sada barevných symbolů, které propojují jednotlivé části značky.",
  "Navrhl jsem logo, barvy i podobu webu a vytvořil jeho funkční front-end. Na webu identitu doplňuje pomalý pohyb symbolů a průsvitných ploch; kompozice se přizpůsobuje desktopu i mobilu."
]}
    meta="Logo · Vizuální identita · Web · Motion · 2026"
    next={{ href: "/Portfolio/Projekt-no5", label: "Další projekt: Teach4Future" }}
    heroVisual={<TypefacePreview hero />}
  >
    <TypefaceIdentity />
    <ProjectScreenshots title="Od kompozice k responzivnímu webu." images={[
      { src: "/typeface/2026-10/home-desktop.webp", width: 1440, height: 900, alt: "Skutečná homepage Typeface s vyváženým nadpisem a barevným pásem symbolů", caption: "Desktop: celý úvod webu včetně navigace a hero animace." },
      { src: "/typeface/2026-10/home-mobile.webp", width: 390, height: 844, alt: "Mobilní homepage Typeface s většími symboly a menší průsvitnou plochou", caption: "Mobil: upravený poměr nadpisu, symbolů a průsvitné plochy." },
    ]} />
  </SimpleProjectPage>;
}
