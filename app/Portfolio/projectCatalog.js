import { digitalCallProject } from "./digitalCallProject";
import { lensProject } from "./lensProject";
import { typefaceProject } from "./typefaceProject";

// Existing captures keep their original app data and language. A second frame
// shows a distinct step of the workflow; the previews are not live embeds.
export const selectedProjects = [
  {
    ...digitalCallProject,
    id: "digital-call",
    galleryTitle: "Digital Call case study",
    kind: "Produktová studie",
    preview: { next: "/digital-call/handoff-detail-desktop.png" },
  },
  {
    ...lensProject,
    id: "lens",
    galleryTitle: "Lens · Rohlík a Avast",
    kind: "Interaktivní finanční profily",
    preview: {
      video: "/lens/rohlik-scroll.mp4?v=20261220-60fps",
      poster: "/lens/rohlik-poster.webp",
    },
  },
  {
    ...typefaceProject,
    id: "typeface",
    galleryTitle: "Typeface website",
    kind: "Vizuální identita a web",
    image: "/typeface/2026-10/home-desktop.webp",
    preview: { typeface: true },
  },
  {
    id: "teach4future",
    title: "Teach4Future",
    galleryTitle: "Teach4Future",
    year: "2025",
    role: "Web design · Visual design",
    description: "Web vzdělávacího projektu. Programy pro školy, digitální dovednosti a udržitelnost s přehlednou cestou k nabídce a kontaktu.",
    image: "/galery/portB-1.png",
    href: "/Portfolio/Projekt-no5",
    kind: "Komerční web",
  },
];
