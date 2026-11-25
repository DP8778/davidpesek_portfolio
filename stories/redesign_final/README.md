# Redesign finál

Po spuštění `npm run storybook` otevři [Stránky → Úvod · Prism Corners](http://localhost:6006/?path=/story/redesign-final-pages--home). Jsou to stránky ze složky `app/`, které vykresluje i `npm run dev`.

| Ve Storybooku | Co tam najdeš |
| --- | --- |
| Stránky | Úvod s Prism Corners, přehled projektů, životopis a kontakt. |
| Projekty | Digital Call, Lens, Typeface a Kera Natur. Odkazy na živá dema vedou na skutečné weby. |
| Archiv | Všech sedm původních zakázek. V galerii funguje myš i Tab a Enter. |
| Komponenty → Úvod | Navigace při scrollování, hero a skleněné štítky, projektové karty, archivní karty, dovednosti a patička. |
| Komponenty → Projekty | Hlavička s jazykem a režimem, karusel s časovačem, snímky se zvětšením, návrhová rozhodnutí, pohyblivý náhled a identita Typeface, navigace archivu a načítání. |
| Komponenty → Archiv | Galerie s miniaturami, popis zakázky, technické údaje, video a patička. |
| Responzivita | Úvod na telefonu (390 px), tabletu (768 px) a v tmavém režimu; obě produktové studie na telefonu. |

V **Controls** zvolíš počáteční jazyk a na stránkách s přepínačem i počáteční barevný režim. Během procházení pak fungují stejná tlačítka jako na webu. Karta projektu otevře odpovídající položku ve Storybooku; odkaz zpět na projekty se vrátí do části s kartami. CV, kontakt a původní archivní projekty si zachovávají vlastní barevnost. Další šířky můžeš zkoušet přes **Viewport size**.

Při přidání další produkční stránky přidej její story a záznam v `routes.mjs`. Následující kontrola porovná celý adresář `app/` se sestaveným indexem Storybooku a ověří interní odkazy, kotvy, hlavní nadpisy a média ve statickém exportu, včetně dalších obrázků dostupných až po přepnutí miniatury.

```sh
npm run build
npm run build-storybook
npm run check:portfolio
```
