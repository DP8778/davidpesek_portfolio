import { finalPreview, fixedPalette } from "./preview";
import { route } from "./routes.mjs";
import HomePage from "../../app/page";
import PortfolioPage from "../../app/Portfolio/page";
import CvPage from "../../app/Cv/page";
import ContactPage from "../../app/kontakt/page";

export default { ...finalPreview, title: "Redesign finál/Stránky", id: "redesign-final-pages" };

export const Home = { name: "Úvod · Prism Corners", parameters: route("/"), render: () => <HomePage /> };

export const Portfolio = { name: "Přehled projektů", parameters: route("/Portfolio"), render: () => <PortfolioPage /> };

export const Cv = { argTypes: fixedPalette, name: "Životopis", parameters: route("/Cv"), render: () => <CvPage /> };

export const Contact = { argTypes: fixedPalette, name: "Kontakt", parameters: route("/kontakt"), render: () => <ContactPage /> };
