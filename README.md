# Responsiv Hotellwebbplats – Lärarbedömd uppgift 4

Vidareutveckling av hotellwebbplats från Modul 3 till A-nivå i kursen **Webbutveckling nivå 1 (WEBB1000X)** hos Hermods.

## Live-demo
Webbplatsen är publicerad via GitHub Pages:  
[https://aiswiftlysamuel.github.io/samuel-augsburger-modul4/](https://aiswiftlysamuel.github.io/samuel-augsburger-modul4/)

## Filstruktur
* `index.html` – Startsida
* `boka.html` – Bokningssida med tillgängligt HTML5-formulär
* `kontakta.html` – Kontaktsida (inklusive inbäddad Google Maps-karta via `<iframe>`)
* `restaurang.html` – Presentation av hotellets restaurang
* `styles.css` – Extern stilmall uppbyggd enligt DRY-principen (Flexbox, Grid och media queries)
* `script.js` – Klient-JavaScript för interaktivitet (t.ex. mobilmeny/bildspel)
* `bilder/` – Webboptimerade bilder i WebP-format

## Implementerade standarder och A-krav
* **Semantisk HTML5:** Strukturerad med `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` och `<footer>`.
* **Tillgänglighet (WCAG 2.1):** Goda färgkontraster (minst 4.5:1), beskrivande `alt`-texter, samt tydlig koppling mellan `<label for>` och `<input id>`.
* **Typografi & Prestanda:** Systemtypsnittsstackar utan externa anrop samt bildkomprimering i WebP för höga resultat i Google Lighthouse.
* **Kodkvalitet:** Validerad utan fel i både W3C HTML Validator och W3C CSS Validator.