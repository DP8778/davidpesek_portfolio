import { digitalCallProject } from "../digitalCallProject";
import SimpleProjectPage from "../components/SimpleProjectPage";

const paragraphs = [
  "Digital Call je pracovní prototyp pro realitní makléře. Řadí kontakty podle termínu a ukazuje, komu se věnovat právě teď. Detail spojuje poznámky, historii komunikace a další domluvenou aktivitu, aby makléř před hovorem nemusel hledat informace na více místech.",
  "Navrhl jsem rozhraní a vytvořil funkční front-end v Next.js. Propojil jsem výběr kontaktu, záznam výsledku hovoru a naplánování dalšího kroku. Demo používá syntetické kontakty bez skutečného volání; přínos navrženého toku zatím není ověřen s makléři.",
];

const images = [
  { src: "/digital-call/handoff-queue-desktop.png", width: 1440, height: 1000, caption: "Pracovní fronta podle termínu hovoru.", alt: "Digital Call: přehled kontaktů s prošlými a dnešními termíny" },
  { src: "/digital-call/handoff-detail-desktop.png", width: 1440, height: 1000, caption: "Detail kontaktu, poznámky a historie.", alt: "Digital Call: detail Anny Novotné s poznámkou a historií komunikace" },
  { src: "/digital-call/handoff-outcome-desktop.png", width: 1440, height: 1000, caption: "Výsledek hovoru a další termín.", alt: "Digital Call: formulář pro záznam výsledku hovoru a naplánování další aktivity" },
  { src: "/digital-call/story-confirmation-desktop.png", width: 896, height: 385, caption: "Potvrzení uloženého výsledku.", alt: "Digital Call: potvrzení výsledku Nedovoláno a dalšího hovoru na 13. října v 16:00" },
];

export default function DigitalCallCaseStudy() {
  return <SimpleProjectPage project="Digital Call" paragraphs={paragraphs} images={images}
    demoUrl={digitalCallProject.demoUrl}
    sourceUrl="https://github.com/DP8778/digital_call_module"
    next={{ href: "/Portfolio/Lens", label: "Pokračovat na Lens" }} />;
}
