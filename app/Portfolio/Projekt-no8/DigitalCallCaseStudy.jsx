import { digitalCallProject } from "../digitalCallProject";
import SimpleProjectPage from "../components/SimpleProjectPage";

const paragraphs = [
  "Digital Call je pracovní prototyp pro realitní makléře. Řadí kontakty podle termínu a ukazuje, komu se věnovat právě teď. Detail spojuje poznámky, historii komunikace a další domluvenou aktivitu, aby makléř před hovorem nemusel hledat informace na více místech.",
  "Navrhl jsem rozhraní a vytvořil funkční front-end v Next.js. Propojil jsem výběr kontaktu, záznam výsledku hovoru a naplánování dalšího kroku. Demo používá syntetické kontakty bez skutečného volání; přínos navrženého toku zatím není ověřen s makléři.",
];

const images = [
  { src: "/digital-call/2026-12/queue.webp", width: 1440, height: 1000, caption: "Pracovní fronta podle termínu hovoru.", alt: "Digital Call: přehled kontaktů s prošlými a dnešními termíny" },
  { src: "/digital-call/2026-12/detail.webp", width: 1440, height: 1000, caption: "Detail kontaktu, poznámky a historie.", alt: "Digital Call: detail Anny Novotné s poznámkou a historií komunikace" },
  { src: "/digital-call/2026-12/process.webp", width: 1440, height: 1000, caption: "Proces a rozpracované kontakty.", alt: "Digital Call: kanban s kontakty rozdělenými podle procesního stavu" },
  { src: "/digital-call/2026-12/new-contacts.webp", width: 1440, height: 1000, caption: "Zásobník nových kontaktů.", alt: "Digital Call: nové kontakty s vyhledáváním a filtry nemovitostí" },
];

export default function DigitalCallCaseStudy() {
  return <SimpleProjectPage project="Digital Call" paragraphs={paragraphs} images={images}
    demoUrl={digitalCallProject.demoUrl}
    sourceUrl="https://github.com/DP8778/digital_call_module"
    next={{ href: "/Portfolio/Lens", label: "Pokračovat na Lens" }} />;
}
