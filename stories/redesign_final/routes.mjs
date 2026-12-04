// The preview maps real site URLs to stories. External demos, downloads and mail
// keep their original URLs. The production application never imports this map.
export const pages = {
  "/": "redesign-final-pages--home",
  "/Portfolio": "redesign-final-pages--portfolio",
  "/Cv": "redesign-final-pages--cv",
  "/kontakt": "redesign-final-pages--contact",
  "/Portfolio/Projekt-no8": "redesign-final-projects--digital-call",
  "/Portfolio/Lens": "redesign-final-projects--lens",
  "/Portfolio/Typeface": "redesign-final-projects--typeface",
  "/Portfolio/Kera-Natur": "redesign-final-projects--kera-natur",
  "/Portfolio/Projekt-no1": "redesign-final-archive--nevrala",
  "/Portfolio/Projekt-no2": "redesign-final-archive--ruzicka",
  "/Portfolio/Projekt-no3": "redesign-final-archive--dalesicky",
  "/Portfolio/Projekt-no4": "redesign-final-archive--dear-diary",
  "/Portfolio/Projekt-no5": "redesign-final-archive--teach-4-future",
  "/Portfolio/Projekt-no6": "redesign-final-archive--intertaz-plus",
  "/Portfolio/Projekt-no7": "redesign-final-archive--bbb-krby",
};

export function route(pathname) {
  return { finalPath: pathname, nextjs: { appDirectory: true, navigation: { pathname } } };
}
