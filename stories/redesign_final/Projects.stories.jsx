import { finalPreview } from "./preview";
import { route } from "./routes.mjs";
import DigitalCallPage from "../../app/Portfolio/Projekt-no8/page";
import LensPage from "../../app/Portfolio/Lens/page";
import TypefacePage from "../../app/Portfolio/Typeface/page";
import KeraNaturPage from "../../app/Portfolio/Kera-Natur/page";

export default { ...finalPreview, title: "Redesign finál/Projekty", id: "redesign-final-projects" };

export const DigitalCall = { name: "Digital Call", parameters: route("/Portfolio/Projekt-no8"), render: () => <DigitalCallPage /> };

export const Lens = { name: "Lens", parameters: route("/Portfolio/Lens"), render: () => <LensPage /> };

export const Typeface = { name: "Typeface", parameters: route("/Portfolio/Typeface"), render: () => <TypefacePage /> };

export const KeraNatur = { name: "Kera Natur", parameters: route("/Portfolio/Kera-Natur"), render: () => <KeraNaturPage /> };
