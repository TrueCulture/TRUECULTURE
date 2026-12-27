# trueculture.nl

@AGENTS.md

Website van True Culture Marketing in Groningen. Hoofddoel: bezoekers laten solliciteren, appen of bellen.
Alles moet vooral goed werken op een telefoon. De eigenaar leest Nederlands.

## Afspraken

**Werkwijze**
- `main` staat direct live. Zet daar nooit iets op zonder akkoord van de eigenaar. Werk op een aparte branch.
- Laat eerst screenshots zien. Pas na akkoord verder bouwen of live zetten.
- Volgorde: eerst de homepage op de telefoon helemaal goed, dan pas de andere pagina's en live zetten.
- Grote aanpassingen aan het ontwerp mogen.
- Controleer aan het eind met de skill `ponytail-review` en werk dit bestand bij.
- De repository is openbaar: geen wachtwoorden, sleutels of privégegevens.
- `werk.trueculture.nl` is van de recruitment agent. Daar blijven we van af.

**Behouden:** zwart met geel, het logo, de gorilla en de kop "€300+ per dag".

**Niet stukmaken:** alle bestaande adressen (vooral `/solliciteren` en `/vacatures/promotor`), het
sollicitatieformulier, de knoppen voor WhatsApp en bellen, en de privacytekst.

**Tekst**
- Loondienst: vast uurloon plus provisie. Noem nooit een bedrag voor het uurloon.
- Schrijf "€300+ per dag", zonder "is mogelijk".
- Vermijd: salesbureau, sales, deur-aan-deur, in-store. Schrijf liever "op verschillende locaties".
- De promotor werkt op verschillende locaties (winkelcentrum, straat, event), niet bij mensen thuis. Dat geldt ook voor
  tekeningen en foto's. Schrijf over mensen enthousiast maken, niet over een "nee".
- Geen "je zit nergens aan vast" of "zonder verplichtingen". Die zinnen zijn er bewust uit.
- Verzin geen cijfers, reviews of klanten. Alleen feiten die al op de site staan of die de eigenaar geeft.

**Niet meer terug laten komen:** ronde kaarten overal, gele labels in hoofdletters, nummers 01 t/m 04, vinkjes,
de vier functies dubbel, woorden die aan elkaar plakken in koppen, een lopende tekstband, een zwevende menubalk en
een WhatsApp-knop die over tekst valt.

## Ontwerp: de gorilla boven de daken

Een straatposter in zwart, geel en wit. De gorilla komt boven de daken van Groningen uit, het team loopt eronder.
Karakter: brutaal, direct, nuchter. De code staat in `components/poster/`.

- Eén letter, Archivo: breed en zwaar voor koppen, normaal voor tekst. Koppen in gewone letters, alleen de grote
  regels (`FitLine`) in hoofdletters.
- Vlakken van rand tot rand in geel, zwart en wit. Rechte hoeken, geen schaduw, gloed of verloop.
- Terugkerend detail: de drie strepen van de E uit het logo (menuknop, truien van het team, vlaggen).
- Knoppen op een telefoon zijn minstens 56 pixels hoog. `App ons` en `Bel ons` staan altijd bij de sollicitatieknop.
- Op telefoons staat onderin een vaste balk, behalve als de knoppen van de pagina zelf (`data-actions`) in beeld zijn.
- De tekeningen in `components/poster/art/` hebben vaste kleuren. Een andere themakleur verandert ze niet mee.
- Zolang er geen echte foto's zijn, staan er tekeningen. Geen stockfoto's of gemaakte mensen alsof het het team is.
  Een vacature met een eigen foto toont vanzelf die foto.

### Op de telefoon

- Het eerste scherm telt: de kop, de gorilla en de drie knoppen passen samen in beeld, ook met de balken van de browser
  erbij. Controleer dat op 375×553 (iPhone SE), 360×660 (Galaxy S24), 393×659 (iPhone 15), 412×785 (Pixel 8) en 440×763
  (iPhone 16 Pro Max).
- Elke tekening heeft een eigen telefoonversie in `components/poster/art/phone/`: weinig en grote vormen, van rand tot
  rand, getekend op ware grootte (1 eenheid is 1 pixel). De versie voor grotere schermen staat een map hoger.
- Icoontjes naast tekst zijn 24 pixels (`textIcon`), in de vaste balk en in de grote knoppen onderaan 28.
- Wat je kunt aantikken is minstens 44 pixels hoog, een link midden in een zin ongeveer 40.
- Van de intro bovenaan staan op een telefoon alleen de eerste zin (naast de gorilla) en de laatste (onder de knoppen).
  Wat ertussen staat, het uurloon en de provisie, vertelt het blok eronder.
- De ruimte naast de tekst is `--edge`. Die houdt ook de camera vrij als iemand de telefoon op zijn kant houdt.

## Stand van zaken

**Af, nog niet live** (branch `claude/sharp-cori-aijadp`)
- De homepage, met een eigen uitwerking voor de telefoon. De andere pagina's zijn precies zoals ze waren.
- Let op: in een andere sessie is ook een ontwerp voor de homepage gemaakt (branch `claude/wonderful-gates-c8kp5t`).
  De eigenaar kiest er één. De twee gaan niet samen.

**Nog te doen**
1. Akkoord van de eigenaar op de telefoonversie van de homepage. Tot die tijd niets live en geen andere pagina's.
2. Echte foto's: het team dat op pad gaat, een gesprek op straat, een stand op een event, het team na een werkdag.
   Staand (4:5) voor de rij op de homepage, liggend (ongeveer 2:1) per vacature.
3. De andere pagina's in dezelfde stijl: `/vacatures` en de vacatures zelf, `/zo-werkt-het`, `/over-ons`,
   `/solliciteren`, `/privacy` en de 404. Ze krijgen dan `PosterChrome` in plaats van `SiteChrome`.
4. Daarna opruimen: het oude menu en de oude onderkant, de bloksoorten `marquee`, `comparison` en `introSplit` (staan
   nergens meer op een pagina), de oude stijlen in `app/globals.css` en het vooraf laden van Inter in `lib/fonts.ts`
   (de homepage gebruikt dat lettertype niet, maar laadt het wel).
5. De blokken voor video's en ervaringen van collega's zijn verborgen zolang ze leeg zijn. Ze hebben nog het oude
   uiterlijk. Aanpassen zodra er echte video's of ervaringen zijn.
6. In het beheer: voorbeeldteksten noemen nog "deur-aan-deur", en op de homepage doen sommige velden niets meer
   (label boven de kop, achtergrond, swipen, lettertype, hoeken en menustijl).

## Techniek

- De teksten staan in `lib/cms/seed.ts`. Er is geen database gekoppeld, dus het beheer (`/admin`) werkt nu niet.
- Een pagina is een lijst blokken: velden in `lib/cms/blocks.ts`, weergave via `components/site/Sections.tsx`.
- De homepage is `app/page.tsx`. De andere pagina's staan in `app/(site)`.
- Controleren: `npx tsc --noEmit`, `npx eslint .`, `npx next build` en daarna `npx playwright test`. De tests hebben een
  lege Postgres-database nodig met "test" in de naam (`E2E_DATABASE_URL`). Die wordt bij elke start leeggemaakt.
- Zie je op je eigen computer nog oude teksten na een wijziging in `seed.ts`? Verwijder `.next/cache/fetch-cache` en
  bouw opnieuw. Live speelt dit niet: daar begint elke versie met een lege opslag.
