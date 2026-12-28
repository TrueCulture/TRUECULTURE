# trueculture.nl

@AGENTS.md

Website van True Culture Marketing in Groningen. Hoofddoel: bezoekers laten solliciteren, appen of bellen.
Alles moet vooral goed werken op een telefoon. De eigenaar leest Nederlands.

## Afspraken

**Werkwijze**
- `main` staat direct live. Zet daar nooit iets op zonder akkoord van de eigenaar. Werk op een aparte branch.
- Laat eerst screenshots zien, van telefoon en computer. Pas na akkoord verder bouwen of live zetten.
- De telefoon gaat voor. Grote aanpassingen aan het ontwerp mogen.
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

**Niet meer terug laten komen:** kaarten om elke tekst, gele labels in hoofdletters, nummers 01 t/m 04, vinkjes,
de vier functies dubbel, woorden die aan elkaar plakken in koppen, een lopende tekstband, een zwevende menubalk en
een WhatsApp-knop die over tekst valt.

## Ontwerp: mensen eerst

De eigenaar gaf www.the-a-team-agency.com als voorbeeld: een bureau met dezelfde kleuren en overal echte foto's van het
team. We nemen de aanpak over: foto's voorop, grote koppen boven smalle tekst en woorden op een streep van een marker.
Het is inspiratie, geen kopie. Hun foto's, teksten en lettertype gebruiken we niet.

- Eén letter: Archivo. Koppen zwaar en in gewone letters. De smalle, schuine versie is alleen voor woorden op een streep
  van een marker: geel op licht en op zwart, zwart op geel.
- De pagina is gebroken wit, met zwarte vlakken van rand tot rand. Geel is voor de opening van de homepage, de oproep
  onderaan, de knoppen en de marker. Geen schaduw, gloed of verloop.
- De gorilla hoort bij de achtergrond. Hij staat als een muurschildering in het geel van de opening, de oproep onderaan en
  de pagina "bestaat niet": veel groter dan alles ervoor, in een donkerder en een lichter geel. Zet hem daar niet meer in
  zwart-wit tussen de mensen. Zijn ogen blijven vrij: op een telefoon in een strook onder de kop, op een computer rechts
  van de tekst. Het onderdeel heet `Mural`, de maten staan in `site.css`.
- Wissel de breedtes af: tekst ongeveer 540 pixels, foto's tot 1200, een rij foto's van rand tot rand.
- Een blok met een foto ernaast begint links, een blok over de hele breedte staat in het midden.
- Alleen foto's, knoppen, invoervelden en het vlak van het formulier en de vragen hebben ronde hoeken. Tekst staat los op
  de pagina, met hooguit een lijn ertussen. Een paar foto's hangen een beetje scheef.
- Terugkerend detail: de drie strepen van de E uit het logo (menuknop en truien).
- `App ons` en `Bel ons` staan altijd bij de sollicitatieknop. Op een telefoon zijn die knoppen 56 pixels hoog.
- Op telefoons staat onderin een vaste balk, behalve als de knoppen van de pagina zelf (`data-actions`) in beeld zijn en
  op `/solliciteren`.

### Op de telefoon

- Het eerste scherm telt: de kop, de ogen van de gorilla, het team en de drie knoppen passen samen in beeld, ook met de
  balken van de browser erbij. Controleer dat op 375×553 (iPhone SE), 360×660 (Galaxy S24), 393×659 (iPhone 15), 412×785
  (Pixel 8) en 440×763 (iPhone 16 Pro Max).
- Icoontjes naast tekst zijn 24 pixels (`textIcon`), in de vaste balk 28.
- Wat je kunt aantikken is minstens 44 pixels hoog, een link midden in een zin ongeveer 40.
- Van de intro bovenaan de homepage staan alleen de eerste zin (onder de kop) en de laatste (onder de knoppen) er. Het
  uurloon en de provisie staan in het blok daaronder.
- De ruimte naast de tekst is `--edge`. Die houdt ook de camera vrij als iemand de telefoon op zijn kant houdt.

## Foto's en video's

- Er zijn 22 plekken voor een foto en 4 voor een video (`lib/photo-places.ts`). Zolang er niets is, staat er een tekening
  uit `fotos/voorbeeld/`. Een foto `fotos/<naam>.jpg` vervangt de tekening met dezelfde naam, overal waar die staat.
- De lijst voor de eigenaar staat in `fotos/LEESMIJ.md`: welke foto, staand of liggend, en waar hij komt.
- Stuurt de eigenaar een foto? Maak hem eerst kleiner en haal de locatie eruit, want de repository is openbaar:
  `node -e "require('sharp')('in.jpg').rotate().resize({width:2400,withoutEnlargement:true}).jpeg({quality:82}).toFile('fotos/naam.jpg')"`.
  Kijk daarna op telefoon en computer of niemand half buiten beeld valt.
- Geen stockfoto's of gemaakte mensen alsof het het team is. Wie herkenbaar op een foto staat, moet dat goed vinden.
- Op de tekeningen staat nu "Foto volgt" en "Video volgt". **Voor het live gaat** moet `showMediaPlaceholders` in
  `lib/cms/seed.ts` op `false`. Dan verdwijnen die meldingen, en ook wat alleen uit tekeningen bestaat: de werkfoto's en
  de video's op de homepage, het team op Over ons en de video op Zo werkt het. De andere tekeningen blijven staan.
- Een video toevoegen kan alleen in het beheer, en dat heeft een database nodig.
- Het plaatje bij een gedeelde vacature (`lib/og/vacancy-image.tsx`) toont de gorilla, of een foto uit het beheer. De
  foto's uit `fotos/` gebruikt het nog niet.

## Stand van zaken

**Af, nog niet live** (branch `claude/sharp-cori-aijadp`)
- Alle pagina's in het nieuwe ontwerp, met tekeningen op de plekken van de foto's. De eigenaar vindt deze richting goed.
- Op verzoek van de eigenaar staat de gorilla nu groot in de gele achtergrond, in plaats van tussen de collega's.
- Let op: in een andere sessie is ook een ontwerp voor de homepage gemaakt (branch `claude/wonderful-gates-c8kp5t`).
  De eigenaar kiest er één. De twee gaan niet samen.

**Nog te doen**
1. Akkoord van de eigenaar op de grote gorilla. Er gaat niets live zonder apart akkoord.
2. Foto's van de eigenaar, en namen en functies voor het team op Over ons (`people` in `lib/cms/seed.ts`).
3. `showMediaPlaceholders` op `false`, alles nog een keer bekijken op telefoon en computer, en dan pas live.
4. Daarna: de foto's uit `fotos/` ook gebruiken in het plaatje bij een gedeelde vacature.
5. Als er video's van collega's zijn: eerst een database koppelen. Geschreven ervaringen kunnen ook zonder, in
   `seedTestimonials` in `lib/cms/seed.ts`.

## Techniek

- De teksten staan in `lib/cms/seed.ts`. Er is geen database gekoppeld, dus het beheer (`/admin`) werkt nu niet.
- Een pagina is een lijst blokken: velden in `lib/cms/blocks.ts`, weergave via `components/site/Sections.tsx`. De blokken
  staan in `home-blocks.tsx` en `page-blocks.tsx`, een vacature heeft een eigen opbouw in `VacancyView.tsx`.
- De pagina's staan in `app/(site)`. Kleuren, koppen en de marker staan in `components/site/site.css`. Gewone regels
  daarin winnen van de klassen van Tailwind, behalve wat met `@utility` is gemaakt.
- Controleren: `npx tsc --noEmit`, `npx eslint .`, `npx next build` en daarna `npx playwright test`. De tests hebben een
  lege Postgres-database nodig met "test" in de naam (`E2E_DATABASE_URL`). Die wordt bij elke start leeggemaakt.
- Zie je op je eigen computer nog oude teksten na een wijziging in `seed.ts`? Verwijder `.next/cache/fetch-cache` en
  bouw opnieuw. Live speelt dit niet: daar begint elke versie met een lege opslag.
