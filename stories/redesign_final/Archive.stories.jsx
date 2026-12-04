import { finalPreview, fixedPalette } from "./preview";
import { route } from "./routes.mjs";
import NevralaPage from "../../app/Portfolio/Projekt-no1/page";
import RuzickaPage from "../../app/Portfolio/Projekt-no2/page";
import DalesickyPage from "../../app/Portfolio/Projekt-no3/page";
import DearDiaryPage from "../../app/Portfolio/Projekt-no4/page";
import Teach4FuturePage from "../../app/Portfolio/Projekt-no5/page";
import IntertazPlusPage from "../../app/Portfolio/Projekt-no6/page";
import BbbKrbyPage from "../../app/Portfolio/Projekt-no7/page";

export default { ...finalPreview, argTypes: { ...finalPreview.argTypes, ...fixedPalette }, title: "Redesign finál/Archiv", id: "redesign-final-archive" };

export const Nevrala = { name: "František Nevřala", parameters: route("/Portfolio/Projekt-no1"), render: () => <NevralaPage /> };

export const Ruzicka = { name: "Malířství Růžička", parameters: route("/Portfolio/Projekt-no2"), render: () => <RuzickaPage /> };

export const Dalesicky = { name: "Zámečnictví Dalešický", parameters: route("/Portfolio/Projekt-no3"), render: () => <DalesickyPage /> };

export const DearDiary = { name: "Dear Diary", parameters: route("/Portfolio/Projekt-no4"), render: () => <DearDiaryPage /> };

export const Teach4Future = { name: "Teach4Future", parameters: route("/Portfolio/Projekt-no5"), render: () => <Teach4FuturePage /> };

export const IntertazPlus = { name: "IntertazPlus", parameters: route("/Portfolio/Projekt-no6"), render: () => <IntertazPlusPage /> };

export const BbbKrby = { name: "BBB Krby", parameters: route("/Portfolio/Projekt-no7"), render: () => <BbbKrbyPage /> };
