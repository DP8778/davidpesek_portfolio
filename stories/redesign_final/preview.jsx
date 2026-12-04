import { useLayoutEffect, useRef, useState } from "react";
import { addons } from "storybook/preview-api";
import { SELECT_STORY } from "storybook/internal/core-events";
import LanguageProvider from "../../app/i18n/LanguageProvider";
import { LANGUAGE_KEY } from "../../app/i18n/core.mjs";
import { pages } from "./routes.mjs";

const THEME_KEY = "dp-portfolio-theme";
let nextVisit;

function scrollToId(id) {
  const element = document.getElementById(id);
  if (!element) return false;
  element.scrollIntoView({ block: "start", behavior: "instant" });
  return true;
}

function FinalCanvas({ id, path, language, theme, children }) {
  const [ready, setReady] = useState(false);
  const root = useRef(null);
  const localClick = useRef(null);
  const visit = useRef(nextVisit?.id === id ? nextVisit : null);

  // Seed before mounting the actual app, which reads its preferences on mount.
  // Restore them on exit so this collection doesn't change other stories.
  useLayoutEffect(() => {
    nextVisit = undefined;
    const query = new URL(window.location.href);
    const before = [localStorage.getItem(LANGUAGE_KEY), localStorage.getItem(THEME_KEY), query.searchParams.get("lang")];
    const initialLanguage = visit.current?.language || language;
    query.searchParams.set("lang", initialLanguage);
    if (window.parent !== window) query.hash = visit.current?.anchor || "";
    window.history.replaceState(window.history.state, "", query);
    localStorage.setItem(LANGUAGE_KEY, initialLanguage);
    localStorage.setItem(THEME_KEY, visit.current?.theme || theme);
    setReady(true);
    return () => {
      [LANGUAGE_KEY, THEME_KEY].forEach((key, i) => {
        if (before[i] === null) localStorage.removeItem(key);
        else localStorage.setItem(key, before[i]);
      });
      const current = new URL(window.location.href);
      if (before[2] === null) current.searchParams.delete("lang");
      else current.searchParams.set("lang", before[2]);
      window.history.replaceState(window.history.state, "", current);
    };
  }, [language, theme]);

  useLayoutEffect(() => {
    if (!ready) return;
    const frame = requestAnimationFrame(() => {
      const anchor = visit.current?.anchor || (window.parent === window && decodeURIComponent(window.location.hash.slice(1)));
      if (!anchor || !scrollToId(anchor)) window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [ready]);

  function navigate(event) {
    const link = event.target.closest?.("a[href]");
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self") ||
        event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.getAttribute("href"), new URL(path, window.location.origin));
    const pathname = url.pathname.replace(/\/$/, "") || "/";
    const target = pages[pathname];
    if (url.origin !== window.location.origin || !target) return;
    const anchor = decodeURIComponent(url.hash.slice(1));
    if (pathname === path && anchor && document.getElementById(anchor)) {
      // Storybook's iframe has a parent browsing target. Keep fragments inside
      // the canvas and allow the real React menu's onClick to close the menu.
      event.preventDefault();
      const oldURL = window.location.href;
      const next = new URL(oldURL);
      next.hash = url.hash;
      window.history.replaceState(window.history.state, "", next);
      if (next.href !== oldURL) window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL: next.href }));
      localClick.current = { event: event.nativeEvent, anchor };
      return;
    }
    event.preventDefault();
    if (target === id) { window.scrollTo(0, 0); return; }
    const language = url.searchParams.get("lang") || document.documentElement.lang;
    const theme = root.current?.querySelector("[data-theme]")?.dataset.theme || localStorage.getItem(THEME_KEY);
    if (window.parent === window) {
      const preview = new URL(window.location.href);
      preview.searchParams.set("id", target);
      preview.searchParams.set("args", "theme:" + theme + ";language:" + language);
      preview.hash = url.hash;
      window.location.assign(preview);
    } else {
      nextVisit = { id: target, anchor, language, theme };
      addons.getChannel().emit(SELECT_STORY, { storyId: target });
    }
  }

  function finishAnchor(event) {
    if (localClick.current?.event !== event.nativeEvent) return;
    // The menu has handled the click. Avoid a second scroll from Lenis on
    // window: it would measure the target against the previous scroll offset.
    event.stopPropagation();
    const { anchor } = localClick.current;
    localClick.current = null;
    requestAnimationFrame(() => scrollToId(anchor));
  }

  return <div ref={root} data-final-story={ready ? id : undefined} onClickCapture={navigate} onClick={finishAnchor}>
    {ready && <LanguageProvider>{children}</LanguageProvider>}
  </div>;
}

export const fixedPalette = { theme: { control: false, table: { disable: true } } };

export const phone = { viewport: { value: "phone390", isRotated: false } };
export const tablet = { viewport: { value: "tablet768", isRotated: false } };

export const finalPreview = {
  decorators: [(Story, { id, parameters, args }) =>
    <FinalCanvas key={[id, args.language, args.theme].join("-")} id={id} path={parameters.finalPath || "/"} language={args.language} theme={args.theme}>
      <Story />
    </FinalCanvas>],
  args: { language: "cs", theme: "light" },
  argTypes: {
    language: { name: "Jazyk při otevření", control: "inline-radio", options: ["cs", "en"] },
    theme: { name: "Režim při otevření", control: "inline-radio", options: ["light", "dark"] },
  },
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true },
    viewport: { options: {
      phone390: { name: "Telefon · 390 px", styles: { width: "390px", height: "844px" }, type: "mobile" },
      tablet768: { name: "Tablet · 768 px", styles: { width: "768px", height: "1024px" }, type: "tablet" },
    } },
  },
};
