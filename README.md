# Responsiv Hotellwebbplats – Lärarbedömd uppgift 4

Vidareutveckling av hotellwebbplats från Modul 3 till A-nivå i kursen **Webbutveckling nivå 1 (WEBB1000X)** hos Hermods.

## Live-demo
Webbplatsen är publicerad via GitHub Pages:  
[https://aiswiftlysamuel.github.io/samuel-augsburger-modul4/](https://aiswiftlysamuel.github.io/samuel-augsburger-modul4/)

## Filstruktur
* `index.html` – Startsida.
* `boka.html` – Bokningssida med tillgängligt HTML5-formulär.
* `restaurang.html` – Presentation av hotellets restaurang.
* `hitta.html` – Vägbeskrivning samt den inbäddade Google Maps-kartan via `iframe` med `title`-attribut.
* `kontakta.html` – Kontaktuppgifter och tillgängligt kontaktformulär.
* `styles.css` – Extern stilmall uppbyggd enligt DRY-principen (Flexbox, Grid och media queries).
* `script.js` – Klient-JavaScript för interaktivitet (t.ex. mobilmeny/bildspel).
* `bilder/` – Webboptimerade bilder i WebP-format.

## Implementerade standarder och A-krav
* **Semantisk HTML5:** Strukturerad med `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` och `<footer>`.
* **Tillgänglighet (WCAG 2.1):** Samtliga fem text-/bakgrundskombinationer verifierats i AudioEye Color Contrast Checker, samt att `.skip-link`, `:focus-visible`, `aria-hidden="true"` på dekorativa element och `prefers-reduced-motion` implementerats.
* **Typografi & Prestanda:** Modern Font Stacks/systemtypsnittsstackar utan externa anrop samt bildkomprimering i WebP för höga resultat i Google Lighthouse. Chrome Lighthouse-resultat för både Desktop (100 Performance, 100 Accessibility, 96 Best Practices, 100 SEO) och Mobil (99–100 Performance, 100 Accessibility, 96 Best Practices, 100 SEO) samt CLS = 0 via utsatta `width/height`-attribut på samtliga WebP-bilder.
* **Kodkvalitet:** Validerad utan fel i både W3C HTML Validator och W3C CSS Validator.
* **Webbläsartestning:** Webbplatsen verifierats i både Google Chrome och Safari (Web Inspector & responsivt designläge).