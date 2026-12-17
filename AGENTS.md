# Viktorův zápisník: pravidla pro AI

Česká satirická aplikace pro jednoho uživatele: zápisník s FUT kartami, recenze a Herna s minihrami. Jeden HTML soubor, čistý JavaScript, žádný framework, žádný server.
Živě: https://slimaksmazeny.github.io/viktoruv-zapisnik/ (GitHub Pages z větve `main`).

## Postup při každé změně
1. Uprav jen soubory v `src/`. **`index.html` nikdy needituj ručně**, vzniká složením.
2. `node tools/sestav.mjs` (zkontroluje syntaxi a složí `index.html`)
3. `node tools/test.mjs` (asi 10 s). Víc testů pouštěj jen k tomu, co se změnilo.
4. Commit `src/` i `index.html` dohromady a push. Web se obnoví do minuty.

## Kde co je
- `src/sablona.html` kostra, `src/style.css` styly, `src/fonts.css` a `src/bank.json` zakódovaná písma a zvuky: **nečti je, jsou obrovské**.
- Hry mají vlastní soubory `NNx-hra-*.js`, třeba `29b-hra-showdown.js`. Balíčky, cesta sezóny a sady jsou v `19a`, Rádce v `38-radce.js`.
- `src/js/NN-nazev.js` skládá se podle čísel do jednoho společného skriptu. Všechno je v globálním prostoru, takže dávej pozor na stejná jména.
- `02-data` texty a seznamy, `05-stav-a-uloziste` stav `S` a ukládání, `07-zvuk` engine `Snd`, `12-nova-karta` formulář, `14-detail` detail karty, `17-hra-jadro` společné věci pro hry, `18-hra-rozcestnik` úvod Herny, `32` až `34` záloha, galerie a posílání karet, `36-recenze`, `37` porovnání, rande, flaška a ruleta, start aplikace.

## Důležité funkce
- Stav: `S.profiles` (karty), `S.game` (Herna), `persist()` uloží. Každá nová vlastnost karty musí projít `clean()`, v Herně `cleanGame()`, jinak se při načtení zahodí. Starší data musí jít načíst dál.
- Výběr prvků `$()` a `$$()`, text od uživatele **vždy přes `esc()`**. Hlášky `toast()`, dotaz `await ask()`, panel `openPanel(html, titulek)`.
- Hra: funkce `gNazev()` zapsaná v objektu `GAMES` a dlaždice v `gHub()`. Kreslí do `V()`, hlavička `gHead(titulek, podtitulek)`, plátno `GC(host, šířka, výška, popis)` v prvku `.khost` (samo se vejde na obrazovku), časovače přes `gT()`, úklid přes `onEnd()`, výsledek `fin({...})`.
- Postavy do her: `roster()`, portrét `gSrc(p)`. Zvuk `Snd.p('nazev')`, vibrace `Snd.vib(ms)`.

## Pravidla
- Texty česky, krátce a vtipně, bez dlouhých pomlček. Uživateli se tyká.
- Mobil na prvním místě: 412 × 780, tlačítka aspoň 44 px, písmo aspoň 12 px, hra se musí vejít bez posouvání. Respektuj `REDUCED` (omezené animace) a `S.settings.sound`.
- Styl: tmavé pozadí, zlatá `#D4AF37`, písmo Oswald na čísla a nadpisy. Barvy ber z proměnných v `style.css`.
- Karty jen pro osoby 18+. Ve Flašce, Ruletě a Noční výdrži jsou jen jména, ne fotky. Pasovat jde vždy bez trestu. Žádná simulace sexu se skutečnými lidmi.
- Repozitář je veřejný: nikdy do něj nedávej zálohy `.json`, fotky, skutečná jména ani klíče.
- Nikdy neměň: klíče úložiště `viktoruv-zapisnik.v1` a `viktoruv-zapisnik.koncept`, adresu stránky a formát `VZ2:`.
- Při větší změně zvedni `VER` v `02-data` (hledej `const VER`) a přidej řádek do `NEWS`.
