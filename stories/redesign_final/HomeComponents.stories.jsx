import Redesign4Home from "../redesign4/Redesign4Home";
import { finalPreview } from "./preview";

export default { ...finalPreview, title: "Redesign finál/Komponenty/Úvod", id: "redesign-final-home-components" };

export const Menu = { name: "Navigace při scrollování", render: () => <div style={{ minHeight: "200vh" }}><Redesign4Home only="header" /></div> };
export const Hero = { name: "Hero · Prism Corners a skleněné štítky", render: () => <Redesign4Home only="heroPanel" /> };
export const Projects = { name: "Vybrané projekty · karty", render: () => <Redesign4Home only="selectedWork" /> };
export const OlderWork = { name: "Další realizace", render: () => <Redesign4Home only="archiveTeasers" /> };
export const About = { name: "O mně a dovednosti", render: () => <Redesign4Home only="aboutMe" /> };
export const Footer = { name: "Kontakt a patička", render: () => <Redesign4Home only="contact" /> };
