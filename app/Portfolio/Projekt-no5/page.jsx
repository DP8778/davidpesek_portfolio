import SimpleProjectPage from "../components/SimpleProjectPage";

export const metadata = {
  title: "Teach4Future — web vzdělávacího projektu | David Pešek",
  description: "Návrh webu Teach4Future: vzdělávací programy, digitální dovednosti a udržitelnost. Ukázky projektu Davida Peška.",
};

export default function Teach4FuturePage() {
  return <SimpleProjectPage
    project="Teach4Future"
    demoUrl="https://www.teach4future.com/cs/"
    demoLabel="Otevřít web"
    meta="Web design · 2025"
    paragraphs={[
  "Teach4Future je web vzdělávacího projektu, který propojuje digitální dovednosti, inovace a udržitelnost. Představuje programy pro školy i další organizace a pomáhá návštěvníkům najít vhodnou nabídku a kontakt.",
  "Navrhl jsem podobu webu ve Figmě a připravil jeho realizaci na platformě Weblantis. Pracoval jsem s typografií, ilustracemi a uspořádáním obsahu, aby se návštěvníci snadno zorientovali v programech i možnostech zapojení."
]}
    images={[
  {
    "src": "/galery/portB-1.png",
    "width": 1313,
    "height": 741,
    "alt": "Úvodní stránka Teach4Future s představením vzdělávacího projektu",
    "caption": "Úvod webu a představení projektu."
  },
  {
    "src": "/galery/portB-3.png",
    "width": 1457,
    "height": 907,
    "alt": "Teach4Future: představení organizace a možnosti zapojení",
    "caption": "O projektu a možnosti zapojení."
  },
  {
    "src": "/galery/portB-5.png",
    "width": 1519,
    "height": 905,
    "alt": "Teach4Future: program udržitelného vzdělávání a nabídka kurzů",
    "caption": "Vzdělávací program a nabídka kurzů."
  },
  {
    "src": "/galery/portB-7.png",
    "width": 1367,
    "height": 899,
    "alt": "Teach4Future: kontaktní formulář a představení týmu",
    "caption": "Kontakt a představení týmu."
  }
]}
    next={{ href: "/Portfolio/Typeface", label: "Další projekt: Typeface" }}
  />;
}
