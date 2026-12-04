import Home from "../../app/page";
import DigitalCall from "../../app/Portfolio/Projekt-no8/page";
import Lens from "../../app/Portfolio/Lens/page";
import { finalPreview, phone, tablet } from "./preview";
import { route } from "./routes.mjs";

export default { ...finalPreview, title: "Redesign finál/Responzivita", id: "redesign-final-responsive" };

export const HomePhone = { name: "Úvod · telefon", parameters: route("/"), globals: phone, render: () => <Home /> };
export const HomeTablet = { name: "Úvod · tablet", parameters: route("/"), globals: tablet, render: () => <Home /> };
export const HomeDark = { name: "Úvod · tmavý režim", parameters: route("/"), args: { theme: "dark" }, render: () => <Home /> };
export const DigitalCallPhone = { name: "Digital Call · telefon", parameters: route("/Portfolio/Projekt-no8"), globals: phone, render: () => <DigitalCall /> };
export const LensPhone = { name: "Lens · telefon", parameters: route("/Portfolio/Lens"), globals: phone, render: () => <Lens /> };
