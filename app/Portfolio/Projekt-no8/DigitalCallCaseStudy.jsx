import { digitalCallProject } from "../digitalCallProject";
import CaseStudyBrief from "../components/CaseStudyBrief";

const intro = [
  "Fronta řadí práci podle termínu, protože procesní stav sám neříká, komu se ozvat právě teď.",
  "Detail spojuje důvod kontaktu, poslední dohodu a telefon. Historie zůstává dostupná, aniž by zakrývala další krok.",
  "Výsledek hovoru a další aktivita jsou dvě rozhodnutí v jednom pracovním toku. Pouhé otevření detailu ani změna termínu nevytváří pokus.",
  "Jde o demo se syntetickými kontakty, bez skutečného volání. Rozpracovanou poznámku lze po přerušení obnovit; přínos navrženého toku zatím není ověřen s makléři.",
];

function screen(id, label, alt, caption) {
  return {
    id, label, alt, caption,
    desktop: { src: `/digital-call/handoff-${id}-desktop.png`, imageWidth: 1440, imageHeight: 1000 },
    mobile: { src: `/digital-call/handoff-${id}-mobile.png`, imageWidth: 375, imageHeight: 812 },
  };
}

const screens = [
  screen("queue", "Přehled hovorů", "Přehled kontaktů rozdělený na prošlé a dnešní termíny.", "Na jednom místě jsou dnešní hovory i ty, které už měly proběhnout."),
  screen("detail", "Detail kontaktu", "Detail Anny Novotné s posledním pokusem o spojení a poznámkou, že jí vyhovuje čas po 15. hodině.", "Poslední poznámka připomene, na čem se makléř s klientem domluvil."),
  screen("outcome", "Výsledek a další krok", "Ve formuláři je vybraný výsledek Nedovoláno a pod ním termín dalšího hovoru.", "Makléř uloží výsledek a naplánuje další zavolání."),
];

export default function DigitalCallCaseStudy() {
  return <CaseStudyBrief
    project="Digital Call"
    eyebrow="Pracovní prototyp · 2026"
    description="Komu se věnovat, co vědět před hovorem a jak navázat. Pracovní prototyp organizuje informace podle rozhodnutí makléře."
    introHeadings={["Priorita a kontext", "Výsledek a pokračování"]}
    intro={intro}
    screens={{ light: screens, dark: screens }}
    demoUrl={digitalCallProject.demoUrl}
    sourceUrl="https://github.com/DP8778/digital_call_module"
    next={{ href: "/Portfolio/Lens", label: "Pokračovat na Lens" }}
  />;
}
