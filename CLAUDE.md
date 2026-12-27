# trueculture.nl

@AGENTS.md

De website van True Culture Marketing (Groningen). Dit bestand houdt bij wat is afgesproken, wat af is en wat nog moet. Werk het bij na elke stap.

## Doel

Bezoekers laten **solliciteren, appen of bellen**. De site moet eruitzien als het werk van een webdesigner, niet als een standaard AI-website, en moet vooral op een **telefoon** goed werken.

## Vaste afspraken

**Behouden:** zwart met geel, het logo, de gorilla en de kop "€300+ per dag".

**Tekst**
- Loondienst: vast uurloon plus provisie. Noem geen bedrag voor het uurloon.
- Schrijf "€300+ per dag", zonder "is mogelijk".
- Vermijd: salesbureau, sales, deur-aan-deur, in-store. Schrijf liever "op verschillende locaties".
- De promotor werkt op steeds andere locaties (winkelcentrum, straat, event), niet bij mensen thuis. Dat geldt ook voor beeld.
- Schrijf over mensen enthousiast maken en overtuigen, niet over een "nee".
- Geen zinnen als "je zit nergens aan vast" of "zonder verplichtingen".
- Verzin geen cijfers, reviews of klanten. Ook geen verzonnen of gegenereerde foto's van mensen: alleen echte foto's die de eigenaar aanlevert.

**Niet stukmaken**
- Alle bestaande adressen, vooral `/solliciteren` en `/vacatures/promotor`.
- Het sollicitatieformulier, de knoppen voor WhatsApp en bellen, en de privacytekst.
- `werk.trueculture.nl` is van de recruitment agent: daar blijven we van af.
- De repository is openbaar: geen wachtwoorden, sleutels of privégegevens erin.

**Werkwijze**
- Werk op een aparte branch. Zet **nooit** iets op `main` zonder akkoord van de eigenaar: `main` staat direct live.
- Eerst laten zien (voorbeeldlink of screenshots van telefoon en computer), dan pas verder bouwen.
- Gebruik de skill `unslop` voor het ontwerp en controleer aan het eind met `ponytail-review`.

## Ontwerprichting

- **Product:** True Culture werft promotors (bijbaan of fulltime) in Groningen, Friesland en Drenthe. De site moet jonge mensen laten solliciteren, appen of bellen.
- **Karakter:** direct, energiek, eerlijk.
- **Wereld:** de straat. Asfaltzwart en het geel van wegmarkering; het affiche. Breed en vet zoals het logo, hoekig zoals de gorilla.
- **Momenten:** (1) de kop als affiche, "€300+ / PER DAG" over de volle breedte, met daarnaast een geel vlak waarin de zwarte gorilla op een lijn staat; (2) onderaan het WhatsApp-bericht dat al klaarstaat, als echt berichtje.
- **Signatuur:** turfstreepjes. Het rekenvoorbeeld in de kop ("4 klanten op een dag = €320") en kleine gele streepjes als markering in lijsten.

**Regels die hieruit volgen (ook voor de pagina's die nog moeten)**
- Lijnen en lijsten in plaats van ronde kaarten. Hoeken zijn recht, er zijn geen schaduwen, gloed of korrel.
- Geen labels in hoofdletters, geen nummers 01 t/m 04, geen vinkjes, geen lopende tekstband.
- Geel alleen voor: de hoofdknop, het gele vlak in de kop, de afsluitende band en de streepjes. WhatsApp-groen alleen bij WhatsApp.
- Letters: Archivo, breed. `poster` (hoofdletters, passend op de breedte) alleen voor de kop bovenaan en de afsluitende oproep; alle andere koppen `display` in gewone schrijfwijze, zodat woorden niet aan elkaar plakken.
- Bouwstenen staan in `components/site/shared.tsx`: `SectionHeading`, `PosterTitle`, `Tally`.
- Menu: een vaste balk bovenaan. Op telefoons vult het open menu het scherm en verschijnt na het scrollen onderaan een balk met Solliciteren, WhatsApp en Bellen (`components/site/ApplyBar.tsx`); die balk schuift de pagina op en valt dus niet over tekst heen.

## Stand van zaken

**Af (branch `claude/wonderful-gates-c8kp5t`, nog niet op `main`)**
- De homepage in de nieuwe stijl: kop met rekenvoorbeeld, "Wat doe je", vacatures als lijst, vergelijking, stappen als tijdlijn, veelgestelde vragen, afsluitende band met het WhatsApp-bericht.
- Voor alle pagina's: het menu (op tablets en computers met WhatsApp en het telefoonnummer erin), de balk onderaan op telefoons, de voettekst, het lettertype en de knoppen.
- De vier functies staan nog maar één keer op de homepage; de lopende tekstband, de zwevende menubalk en de zwevende WhatsApp-knop zijn weg.
- De tekstwijzigingen die tot en met 27 december op `main` stonden, zitten in deze branch. Gecontroleerd met `ponytail-review`; de bevindingen zijn verwerkt.

**Wacht op de eigenaar**
- Akkoord op de homepage (screenshots van telefoon en computer zijn gedeeld). Pas daarna de andere pagina's.
- Er is een tweede branch met een ander ontwerp voor de homepage uit een andere sessie (`claude/sharp-cori-aijadp`). De eigenaar kiest; de twee branches hebben elk een eigen `CLAUDE.md`.
- Mag het rekenvoorbeeld "4 klanten op een dag = €320" in de kop blijven? Het bedrag komt uit het bestaande antwoord bij "Hoeveel kan ik verdienen?".
- Echte foto's: het team op locatie in gesprek, een teamfoto, een training of teamuitje, en eventueel een portret per functie. Zonder database moeten ze in de repository komen te staan; hoe de teksten in `lib/cms/seed.ts` naar zo'n bestand verwijzen, moet dan nog worden gemaakt.

**Moet nog (na akkoord)**
- De andere pagina's in dezelfde stijl: `/vacatures`, `/vacatures/…`, `/zo-werkt-het`, `/over-ons`, `/solliciteren`, `/privacy` en de 404-pagina. Dat zijn deze blokken: `pageHero`, `contactHero`, `servicesDetailed`, `stepsDetailed`, `numberedCards`, `valuesGrid`, `storySplit`, `textCards`, `imageText`, `photoStrip`, `videoStories` en `components/site/VacancyView.tsx`.
- Daarna opruimen: de tijdelijke verkleining van oude koppen (`legacyFit` in `lib/cms/theme-css.ts`, `--tc-heading-scale` in `app/globals.css`), en wat dan nergens meer wordt gebruikt (lopende band, `.grain`, `FadeIn`, de swipe-carrousel).
- Op `/solliciteren` staat het telefoonnummer nog als "+31 6 …"; elders als "06 …" (`displayPhone` in `lib/whatsapp.ts`).
- Op een echte iPhone nakijken (Safari): het open menu, de balk onderaan en het toetsenbord bij het formulier. Dat is alleen in Chromium getest.
- Als er ooit een database wordt gekoppeld: één contentmigratie in `drizzle/content/` voor het hele nieuwe ontwerp (nieuwe velden van de kop en de afsluitende oproep, nieuwe standaardwaarden van de huisstijl). Zonder database toont de site de teksten uit `lib/cms/seed.ts` en is dat niet nodig.

## Hoe de site in elkaar zit

- Een pagina is een lijst blokken. De velden van een blok staan in `lib/cms/blocks.ts`, de weergave in `components/site/*` (gekoppeld in `components/site/Sections.tsx`), de teksten in `lib/cms/seed.ts`.
- De huisstijl (kleuren, letters, hoeken) staat in `lib/theme-options.ts`, `lib/cms/theme-css.ts` en `app/globals.css`.
- Er is geen database gekoppeld; de beheeromgeving en de database-route bestaan wel en worden door de tests gebruikt.

## Controleren

```bash
npx tsc --noEmit -p .
```

```bash
npx eslint
```

```bash
npx next build
```

```bash
npx playwright test --trace off
```

- De tests (`tests/e2e/cms.spec.ts`) hebben een lokale Postgres nodig op `127.0.0.1:5432` met een database `tcm_test`, en een verse `npx next build`. Staat Chromium op een andere plek, geef dat pad dan mee met `PW_CHROMIUM=…`.
- Toont `next dev` oude teksten of ontbreekt er een nieuwe stijl? Stop de server, verwijder `.next/dev/cache` en start opnieuw.
- Toont `next start` op je eigen computer oude teksten na een wijziging in `lib/cms/seed.ts`, of teksten uit de testdatabase? Verwijder `.next/cache/fetch-cache` en bouw opnieuw. Live speelt dit niet: daar krijgt elke versie een eigen opslag.
- Blokken komen bij het scrollen in beeld (`.fade-in`). Maak een screenshot van een hele pagina daarom met minder beweging aan (`reducedMotion: "reduce"`).
