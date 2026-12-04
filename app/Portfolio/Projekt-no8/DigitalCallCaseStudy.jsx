import { digitalCallProject } from "../digitalCallProject";
import CaseStudyBrief from "../components/CaseStudyBrief";

const intro = [
  "Stav „Volat později“ neříká, kdy má makléř zavolat. Proto první obrazovka řadí kontakty podle termínu: zmeškané, dnešní a další naplánované hovory.",
  "U každého kontaktu je vidět čas a nemovitost. Detail připomene poslední domluvu i předchozí pokusy o spojení.",
  "Po hovoru makléř uloží výsledek a naplánuje další krok. Přesun termínu sám o sobě nevytváří záznam uskutečněného hovoru.",
  "V demu lze projít celý postup na ukázkových kontaktech. Rozdělaná práce zůstává uložená i po obnovení stránky.",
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
    description="Pracovní prostor pro realitní makléře. Spojuje přehled plánovaných hovorů, historii kontaktu a domluvu dalšího kroku."
    introHeadings={["Přehled podle termínu", "Návaznost mezi hovory"]}
    intro={intro}
    screens={{ light: screens, dark: screens }}
    demoUrl={digitalCallProject.demoUrl}
    sourceUrl="https://github.com/DP8778/digital_call_module"
    next={{ href: "/Portfolio/Lens", label: "Pokračovat na Lens" }}
  />;
}
