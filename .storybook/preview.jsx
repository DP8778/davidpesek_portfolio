import "../app/globals.css";

/** @type { import('@storybook/nextjs-vite').Preview } */
const preview = {
  parameters: {
    options: { storySort: { order: ["Redesign finál", ["Stránky", "Projekty", "Archiv", "Komponenty", ["Úvod", "Projekty", "Archiv"], "Responzivita"], "*"] } },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
};

export default preview;
