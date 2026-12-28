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

**Twee vacatures:** Promotor op locatie (`/vacatures/promotor`) en Teamleider (`/vacatures/teamleider`). Meer soorten
promotor komen er niet bij, want dat is hetzelfde werk. De adressen van de oude vacatures sturen door naar `promotor`
(`next.config.ts`). Teamleider is een doorgroeistap: werk je nog niet bij ons, dan begin je als promotor.

**Niet meer terug laten komen:** kaarten om elke tekst, gele labels in hoofdletters, nummers 01 t/m 04, vinkjes,
vacatures dubbel op één pagina, woorden die aan elkaar plakken in koppen, een lopende tekstband, een zwevende menubalk en
een WhatsApp-knop die over tekst valt.

## Tekst: de schrijfstijl van de nieuwe vacatures

De eigenaar wil op de website dezelfde stijl en mindset als in de nieuwe vacatureteksten van de recruitment agent. Zijn
feitenlijst (`content/feiten.md` in zijn repository) mag je lezen, niet veranderen.

- Schrijf vanuit zin in het werk: mensen enthousiast maken, ze overtuigen en voor resultaat gaan. Nooit vanuit afwijzing,
  dus niets over een "nee". Hoe je iemand overtuigt die eerst twijfelt, leer je in de training.
- Kort en actief, in de je-vorm en in gewoon Nederlands. Doe geen beloftes en dring niet aan.
- Wees eerlijk over het werk. Bij elke vacature staat dat je mensen aanspreekt en helpt om klant te worden.
- Loondienst: "Je krijgt een vast uurloon, met provisie erbovenop. Wat je op een dag verdient, hangt af van je resultaat."
  Noem provisie altijd samen met het vaste uurloon. Noem nooit een bedrag voor het uurloon, dat hangt af van je leeftijd.
- Er zijn maar twee bedragen: "€300+ per dag", zonder "is mogelijk", en "bij 4 nieuwe klanten op een dag is dat
  bijvoorbeeld €320". Of het uurloon in die €320 zit, is niet bekend. Zeg daar dus niets over.
- Noem "vanaf 16 jaar" alleen met de reden erbij: jonger mag je volgens de wet maar beperkt werken.
- Geen "je zit nergens aan vast" of "zonder verplichtingen". Die zinnen zijn er bewust uit.
- Verzin geen cijfers, reviews of klanten. Alleen feiten die al op de site staan of die de eigenaar geeft. Schrijf dus
  niets over reiskosten, het soort contract, de dag van uitbetaling, de grootte van het team of namen van opdrachtgevers.
- De promotor werkt niet bij mensen thuis of aan de deur. Dat geldt ook voor tekeningen en foto's.

| Niet | Liever |
| --- | --- |
| salesbureau, sales, verkoop, verkoper | marketingbureau, promotor |
| field marketing, face-to-face, het veld in | gesprekken op locatie, met je team op pad |
| deur-aan-deur, in-store, events, een rij plekken | op verschillende locaties, hooguit "bijvoorbeeld in een winkelcentrum" |
| straatwerving, werven | mensen aanspreken en helpen om klant te worden |
| targets | je doel |
| (m/v/x) | Iedereen is welkom: vrouw, man of x. |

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
- Van de intro bovenaan de homepage staat de eerste zin onder de kop en de rest onder de knoppen.
- De ruimte naast de tekst is `--edge`. Die houdt ook de camera vrij als iemand de telefoon op zijn kant houdt.

## Foto's en video's

- Er zijn 20 plekken voor een foto en 4 voor een video (`lib/photo-places.ts`). Zolang er niets is, staat er een tekening
  uit `fotos/voorbeeld/`. Een foto `fotos/<naam>.jpg` vervangt de tekening met dezelfde naam, overal waar die staat.
- De lijst voor de eigenaar staat in `fotos/LEESMIJ.md`: welke foto, staand of liggend, en waar hij komt.
- Stuurt de eigenaar een foto? Maak hem eerst kleiner en haal de locatie eruit, want de repository is openbaar:
  `node -e "require('sharp')('in.jpg').rotate().resize({width:2400,withoutEnlargement:true}).jpeg({quality:82}).toFile('fotos/naam.jpg')"`.
  Kijk daarna op telefoon en computer of niemand half buiten beeld valt.
- Geen stockfoto's of gemaakte mensen alsof het het team is. Wie herkenbaar op een foto staat, moet dat goed vinden.
- `showMediaPlaceholders` in `lib/cms/seed.ts` staat uit. Er staat dus nergens "Foto volgt", en blokken die alleen uit
  tekeningen bestaan, zijn verborgen: de werkfoto's en de video's op de homepage, het team op Over ons en de video op Zo
  werkt het. Ze verschijnen vanzelf bij de eerste echte foto of video.
- Een video toevoegen kan alleen in het beheer, en dat heeft een database nodig.
- Bij het delen in WhatsApp krijgt elke vacature een eigen plaatje (`lib/og/vacancy-image.tsx`): zonder foto de titel in
  het geel, met een foto uit `fotos/` of uit het beheer de titel op een gele streep over die foto. De andere pagina's delen
  `public/brand/og-default.jpg`. Dat is een vast plaatje met de kop van de homepage: verandert die kop, maak het dan
  opnieuw. Houd alle tekst in het midden, want WhatsApp maakt het soms vierkant, en het bestand onder de 600 kB.

## Stand van zaken

**Live sinds 28 december 2026**, met akkoord van de eigenaar
- De hele site in het nieuwe ontwerp, voor telefoon en computer, met tekeningen op de plekken van de foto's.
- Alle teksten in de nieuwe schrijfstijl, behalve de privacytekst. Die is woord voor woord gelijk gebleven.
- De site van daarvoor staat in commit `eeacb0c`.
- In een andere sessie is ook een ontwerp voor de homepage gemaakt (branch `claude/wonderful-gates-c8kp5t`). De twee gaan
  niet samen: zet die branch niet op `main`.

**Nog te doen**
1. Foto's van de eigenaar, en namen en functies voor het team op Over ons (`people` in `lib/cms/seed.ts`).
2. Sollicitaties vanzelf per mail ontvangen. De eigenaar gaf daar op 28 december 2026 akkoord voor. De code en
   `CONTACT_TO_EMAIL` staan klaar, alleen `RESEND_API_KEY` ontbreekt nog in het Vercel-project `trueculture`. Die sleutel
   maakt de eigenaar zelf. Tot dan verstuurt de sollicitant zijn gegevens in de laatste stap zelf ("Nog één tik"). Staat de
   sleutel erin:
   - Zet een nieuwe commit op `main`, want de sleutel werkt pas in een nieuwe versie.
   - Verstuur op de live site een sollicitatie met een naam die met "Proef" begint en kijk of de mail binnenkomt. De
     recruitment agent telt zo'n proef niet mee.
   - Geen mail? Zonder eigen domein mailt Resend alleen naar het adres van het Resend-account zelf. Dat moet dus hetzelfde
     adres zijn als `CONTACT_TO_EMAIL`.
3. Als er video's van collega's zijn: eerst een database koppelen. Geschreven ervaringen kunnen ook zonder, in
   `seedTestimonials` in `lib/cms/seed.ts`.

## Techniek

- De teksten staan in `lib/cms/seed.ts`. Er is geen database gekoppeld, dus het beheer (`/admin`) werkt nu niet.
- De recruitment agent telt sollicitaties in het postvak. Laat in `app/actions/contact.ts` daarom het onderwerp "Nieuwe
  sollicitatie: …" en de regel "Herkomst: …" zoals ze zijn.
- Een pagina is een lijst blokken: velden in `lib/cms/blocks.ts`, weergave via `components/site/Sections.tsx`. De blokken
  staan in `home-blocks.tsx` en `page-blocks.tsx`, een vacature heeft een eigen opbouw in `VacancyView.tsx`.
- De pagina's staan in `app/(site)`. Kleuren, koppen en de marker staan in `components/site/site.css`. Gewone regels
  daarin winnen van de klassen van Tailwind, behalve wat met `@utility` is gemaakt.
- Controleren: `npx tsc --noEmit`, `npx eslint .`, `npx next build` en daarna `npx playwright test`. De tests hebben een
  lege Postgres-database nodig met "test" in de naam (`E2E_DATABASE_URL`). Die wordt bij elke start leeggemaakt.
- Live zetten: na een push naar `main` bouwt Vercel binnen een minuut een versie met het doel `production`. Controleer dat.
  Op 28 december 2026 bleef die uit toen op `main` precies de commit kwam die al als testversie van de branch was gebouwd.
  Zet dan een commit op `main` die nog niet op een andere branch stond.
- Zie je op je eigen computer nog oude teksten na een wijziging in `seed.ts`? Verwijder `.next/cache/fetch-cache` en
  bouw opnieuw. Live speelt dit niet: daar begint elke versie met een lege opslag.
