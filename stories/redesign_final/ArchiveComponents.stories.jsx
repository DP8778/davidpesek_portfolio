import Gallery from "../../app/Portfolio/components/HeroimageD";
import Description from "../../app/Portfolio/components/description";
import Technicals from "../../app/Portfolio/components/TechnicalsG";
import ProjectVideo from "../../app/Portfolio/components/Videodiv2";
import Footer from "../../app/Portfolio/components/Footer-project";
import { filmData as illustration } from "../../app/Portfolio/Projekt-no1/content";
import { filmData as intertaz } from "../../app/Portfolio/Projekt-no6/content6";
import { finalPreview, fixedPalette } from "./preview";
import { route } from "./routes.mjs";

export default { ...finalPreview, argTypes: { ...finalPreview.argTypes, ...fixedPalette }, title: "Redesign finál/Komponenty/Archiv", id: "redesign-final-archive-components" };

export const Images = { name: "Galerie s miniaturami", parameters: route("/Portfolio/Projekt-no4"), render: () => <Gallery /> };
export const Brief = { name: "Popis zakázky", render: () => <Description {...illustration} /> };
export const Specs = { name: "Technické údaje a odkaz", render: () => <Technicals {...intertaz} /> };
export const Video = { name: "Video projektu", render: () => <ProjectVideo /> };
export const ProjectFooter = { name: "Patička projektu", render: () => <Footer /> };
