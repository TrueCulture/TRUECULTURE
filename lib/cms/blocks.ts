import { photoPlaces, videoPlaces } from "@/lib/photo-places";
import { backgroundOptions, defaultsFor, type FieldDef, type Values } from "./fields";

const title: FieldDef = { key: "title", label: "Kop", type: "text", max: 160 };
const highlight: FieldDef = { key: "highlight", label: "Gemarkeerd deel van de kop", type: "text", max: 120, help: "Staat direct na de kop, met een gele streep van een marker erachter. Laat leeg als je geen gemarkeerd deel wilt." };
const intro: FieldDef = { key: "intro", label: "Introductietekst", type: "textarea", max: 600 };
const background: FieldDef = { key: "background", label: "Achtergrond", type: "select", options: backgroundOptions };

const place = (places: Record<string, string>): FieldDef => ({
  key: "place",
  label: "Plek in de fotolijst",
  type: "select",
  options: [{ value: "", label: "Geen" }, ...Object.entries(places).map(([value, label]) => ({ value, label: `${label} (${value})` }))],
  help: "Zolang je zelf niets kiest, staat hier wat bij deze plek hoort: de foto uit de map fotos, of anders een tekening.",
});
const photo: FieldDef[] = [{ key: "image", label: "Foto", type: "image" }, place(photoPlaces)];

const detailLabel: FieldDef = {
  key: "detailLabel",
  label: "Linktekst naar de pagina van de vacature",
  type: "text",
  max: 40,
  help: "Elke vacature heeft een eigen pagina met alle details. Leeg = geen link.",
};

const mediaAspects = [
  { value: "4/3", label: "Liggend (4:3)" },
  { value: "16/9", label: "Breed (16:9)" },
  { value: "1/1", label: "Vierkant" },
  { value: "4/5", label: "Staand (4:5)" },
  { value: "9/16", label: "Staand, zoals een telefoonvideo (9:16)" },
];

export type BlockCategory = "Kop" | "Tekst" | "Media" | "Inhoud" | "Collecties" | "Oproep" | "Contact";

export type BlockDef = {
  label: string;
  description: string;
  category: BlockCategory;
  fields: FieldDef[];
  defaults?: Values;
};

export const blockDefs = {
  hero: {
    label: "Grote openingskop",
    description: "De gele opening van de homepage: kop, het team op een rij en knoppen om te solliciteren, te appen en te bellen. Op de achtergrond staat groot de gorilla.",
    category: "Kop",
    fields: [
      { key: "eyebrow", label: "Regel boven de kop", type: "text", max: 60 },
      title,
      { key: "highlight", label: "Tweede regel van de kop", type: "text", max: 120, help: "Houd de kop kort: hoe minder letters, hoe groter hij kan staan." },
      { ...intro, help: "De eerste zin staat groot onder de kop, op een streep van een marker. De laatste zin staat onder de knoppen." },
      { key: "primaryCta", label: "Hoofdknop", type: "cta", help: "De knoppen App ons en Bel ons staan er vanzelf bij, met de nummers uit Instellingen." },
      { key: "trustPoints", label: "Korte zekerheden onder de knoppen", type: "stringList", itemLabel: "Punt", max: 4, help: "Bijv. ‘Geen cv nodig’. Haalt drempels weg vlak bij de knop." },
    ],
  },
  earnings: {
    label: "Zo verdien je",
    description: "Een foto met een briefje erop waarop een werkdag is uitgerekend: vast uurloon, provisie als geturfde klanten en het bedrag.",
    category: "Inhoud",
    fields: [
      title,
      highlight,
      intro,
      { key: "baseLabel", label: "Eerste regel van de som", type: "text", max: 30 },
      { key: "extraLabel", label: "Tweede regel van de som (na de +)", type: "text", max: 30 },
      { key: "customers", label: "Aantal klanten in het voorbeeld", type: "number", min: 1, max: 8, step: 1 },
      { key: "total", label: "Bedrag bij dat aantal", type: "text", max: 10, help: "Alleen een bedrag dat echt klopt, bijv. ‘€320’." },
      { key: "note", label: "Toelichting", type: "textarea", max: 300 },
      { key: "chatLabel", label: "Tekst van de WhatsApp-link", type: "text", max: 60, help: "Leeg = geen link." },
      { key: "chatMessage", label: "Bericht dat dan klaarstaat", type: "text", max: 160 },
      ...photo,
    ],
  },
  statement: {
    label: "Uitspraak",
    description: "Een paar korte zinnen in het groot op zwart, met een foto ernaast. Vetgedrukte woorden krijgen een gele markering.",
    category: "Tekst",
    fields: [{ key: "text", label: "Tekst", type: "richtext", minimal: true }, ...photo],
  },
  pageHero: {
    label: "Paginakop",
    description: "Kop bovenaan een pagina met een korte introductie, en als je wilt een brede foto eronder.",
    category: "Kop",
    fields: [title, highlight, intro, ...photo],
  },
  servicesOverview: {
    label: "Vacatures (overzicht)",
    description: "Alle gepubliceerde vacatures met hun foto. Een vacature zonder werkplaats staat eronder als volgende stap.",
    category: "Collecties",
    fields: [title, intro],
  },
  servicesDetailed: {
    label: "Vacatures (uitgebreid)",
    description: "Alle gepubliceerde vacatures onder elkaar, met een grote foto en wat je er doet.",
    category: "Collecties",
    fields: [{ key: "pointsTitle", label: "Titel boven de opsomming", type: "text", max: 60 }, detailLabel],
    defaults: { pointsTitle: "Wat je doet", detailLabel: "Bekijk vacature" },
  },
  steps: {
    label: "Stappen (overzicht)",
    description: "De stappen als haltes langs een route, met een foto ernaast.",
    category: "Inhoud",
    fields: [
      title,
      { key: "cta", label: "Link onder de stappen", type: "cta" },
      { key: "items", label: "Stappen", type: "repeater", itemLabel: "Stap", titleKey: "title", max: 8, fields: [
        { key: "title", label: "Titel", type: "text", max: 60 },
        { key: "description", label: "Omschrijving", type: "textarea", max: 400 },
      ] },
      ...photo,
    ],
  },
  stepsDetailed: {
    label: "Stappen (uitgebreid)",
    description: "De stappen als haltes langs een route, elk met een foto, uitleg en wat het oplevert.",
    category: "Inhoud",
    fields: [
      { key: "resultLabel", label: "Label voor het resultaat", type: "text", max: 40 },
      { key: "items", label: "Stappen", type: "repeater", itemLabel: "Stap", titleKey: "title", max: 10, fields: [
        { key: "title", label: "Titel", type: "text", max: 60 },
        { key: "detail", label: "Uitleg", type: "textarea", max: 800 },
        { key: "outcome", label: "Resultaat", type: "text", max: 120 },
        ...photo,
      ] },
    ],
    defaults: { resultLabel: "Resultaat" },
  },
  cases: {
    label: "Cases",
    description: "Toont gepubliceerde cases. Wordt automatisch verborgen als er geen zijn.",
    category: "Collecties",
    fields: [
      title,
      highlight,
      { key: "text", label: "Tekst", type: "textarea", max: 600 },
      { key: "cta", label: "Knop", type: "cta" },
      { key: "show", label: "Welke cases tonen", type: "select", options: [
        { value: "featured", label: "Alleen cases die op de homepage mogen" },
        { value: "all", label: "Alle gepubliceerde cases" },
      ] },
    ],
  },
  faq: {
    label: "Veelgestelde vragen",
    description: "Uitklapbare vragen en antwoorden (ook zichtbaar voor Google), met een foto van wie je kunt appen of bellen.",
    category: "Inhoud",
    fields: [
      title,
      { key: "text", label: "Tekst bij de foto", type: "richtext", minimal: true },
      { key: "items", label: "Vragen", type: "repeater", itemLabel: "Vraag", titleKey: "question", max: 20, fields: [
        { key: "question", label: "Vraag", type: "text", max: 200 },
        { key: "answer", label: "Antwoord", type: "textarea", max: 1500 },
      ] },
      ...photo,
    ],
    defaults: { place: "contact" },
  },
  closingCta: {
    label: "Afsluitende oproep",
    description: "Geel vlak met een grote kop en de knoppen om te solliciteren, te appen en te bellen. Op de achtergrond staat groot de gorilla.",
    category: "Oproep",
    fields: [title, highlight, { key: "text", label: "Tekst", type: "textarea", max: 400 }, { key: "cta", label: "Knop", type: "cta" }],
  },
  storySplit: {
    label: "Verhaal met foto",
    description: "Een kop met tekst en een staande foto ernaast.",
    category: "Tekst",
    fields: [title, { key: "body", label: "Tekst", type: "richtext" }, ...photo],
  },
  valuesGrid: {
    label: "Voordelen of principes",
    description: "Een kop met korte teksten op zwart, met knoppen eronder.",
    category: "Inhoud",
    fields: [
      title,
      { key: "items", label: "Punten", type: "repeater", itemLabel: "Punt", titleKey: "title", max: 12, fields: [
        { key: "title", label: "Titel", type: "text", max: 60 },
        { key: "text", label: "Tekst", type: "textarea", max: 400 },
      ] },
      { key: "secondaryCta", label: "Link naast de knop", type: "cta" },
      { key: "primaryCta", label: "Gele knop", type: "cta" },
      ...photo,
    ],
  },
  team: {
    label: "Het team",
    description: "Portretten van collega's met naam en functie. De laatste plek is van de gorilla en vraagt de bezoeker om erbij te komen.",
    category: "Media",
    fields: [
      title,
      intro,
      { key: "people", label: "Collega's", type: "repeater", itemLabel: "Collega", titleKey: "name", max: 15, fields: [
        { key: "name", label: "Naam", type: "text", max: 60 },
        { key: "role", label: "Functie", type: "text", max: 80 },
        ...photo,
      ] },
      { key: "openText", label: "Tekst bij de open plek", type: "text", max: 60 },
      { key: "cta", label: "Link bij de open plek", type: "cta" },
    ],
  },
  contactHero: {
    label: "Sollicitatieformulier",
    description: "Kop met het sollicitatieformulier en een foto van wie je belt. Formulierteksten beheer je bij Formulieren.",
    category: "Contact",
    fields: [
      title,
      highlight,
      intro,
      { key: "bullets", label: "Voordelen onder de tekst", type: "stringList", itemLabel: "Voordeel", max: 6 },
      { key: "whatsappLabel", label: "Tekst op de WhatsApp-knop", type: "text", max: 60, help: "De knop verschijnt alleen als bij Instellingen een WhatsApp-nummer staat." },
      { key: "formTitle", label: "Titel boven het formulier", type: "text", max: 80 },
      { key: "formIntro", label: "Tekst boven het formulier", type: "text", max: 200 },
      ...photo,
    ],
    defaults: { whatsappLabel: "Eerst een vraag? App ons", place: "contact" },
  },
  numberedCards: {
    label: "Punten naast elkaar",
    description: "Een kop met een paar punten naast elkaar, met of zonder foto's. Met foto's veeg je er op een telefoon doorheen.",
    category: "Inhoud",
    fields: [
      title,
      background,
      { key: "items", label: "Punten", type: "repeater", itemLabel: "Punt", titleKey: "title", max: 9, fields: [
        { key: "title", label: "Titel", type: "text", max: 80 },
        { key: "text", label: "Tekst", type: "textarea", max: 400 },
        ...photo,
      ] },
    ],
  },
  textCards: {
    label: "Tekst met tussenkoppen",
    description: "Stukken tekst met een tussenkop onder elkaar, zoals op de privacypagina.",
    category: "Tekst",
    fields: [
      { key: "items", label: "Stukken", type: "repeater", itemLabel: "Stuk", titleKey: "title", max: 30, fields: [
        { key: "title", label: "Tussenkop", type: "text", max: 120 },
        { key: "body", label: "Tekst", type: "richtext" },
      ] },
    ],
  },
  richText: {
    label: "Tekstblok",
    description: "Vrije tekst met tussenkoppen, vetgedrukte tekst en links.",
    category: "Tekst",
    fields: [title, { key: "body", label: "Tekst", type: "richtext" }, background],
  },
  imageText: {
    label: "Foto of video met tekst",
    description: "Foto of video naast kop, tekst en knop.",
    category: "Media",
    fields: [
      title,
      { key: "body", label: "Tekst", type: "richtext" },
      { key: "image", label: "Foto", type: "image" },
      { key: "video", label: "Video (optioneel, in plaats van de foto)", type: "video", help: "Liefst korter dan een minuut, met ondertitels in de video zelf: de meeste mensen kijken zonder geluid." },
      { key: "poster", label: "Eigen beeld vóór het afspelen (optioneel)", type: "image", help: "Leeg = een beeld uit de video zelf." },
      place({ ...photoPlaces, ...videoPlaces }),
      { key: "mediaAspect", label: "Verhouding van de foto of video", type: "select", options: mediaAspects },
      { key: "imagePosition", label: "Positie van de afbeelding", type: "select", options: [
        { value: "right", label: "Rechts" },
        { value: "left", label: "Links" },
      ] },
      { key: "cta", label: "Knop", type: "cta" },
      background,
    ],
  },
  image: {
    label: "Afbeelding",
    description: "Een losse afbeelding met optioneel bijschrift.",
    category: "Media",
    fields: [
      { key: "image", label: "Afbeelding", type: "image" },
      { key: "caption", label: "Bijschrift", type: "text", max: 200 },
      { key: "aspect", label: "Verhouding", type: "select", options: [
        { value: "original", label: "Origineel" },
        { value: "16/9", label: "Breed (16:9)" },
        { value: "4/3", label: "Standaard (4:3)" },
        { value: "1/1", label: "Vierkant" },
        { value: "21/9", label: "Panorama (21:9)" },
      ] },
      { key: "size", label: "Breedte", type: "select", options: [
        { value: "contained", label: "Zo breed als een lap tekst" },
        { value: "wide", label: "Breed" },
      ] },
      background,
    ],
  },
  photoStrip: {
    label: "Fotostrip",
    description: "Een rij foto's van het werk, van rand tot rand; op een telefoon veeg je erdoorheen.",
    category: "Media",
    fields: [
      title,
      intro,
      { key: "photos", label: "Foto's", type: "repeater", itemLabel: "Foto", titleKey: "caption", max: 8, fields: [
        ...photo,
        { key: "caption", label: "Omschrijving", type: "text", max: 100, help: "Staat onder de foto. Bijv. ‘Op pad met je team’." },
      ] },
    ],
  },
  videoStories: {
    label: "Video's van collega's",
    description: "Korte, staande video's waarin collega's vertellen hoe het werk is.",
    category: "Media",
    fields: [
      title,
      intro,
      { key: "items", label: "Video's", type: "repeater", itemLabel: "Video", titleKey: "role", max: 6, fields: [
        { key: "video", label: "Video", type: "video", help: "Staand (9:16), liefst korter dan een minuut, met ondertitels in de video zelf: de meeste mensen kijken zonder geluid." },
        { key: "poster", label: "Eigen beeld vóór het afspelen (optioneel)", type: "image", help: "Leeg = een beeld uit de video zelf." },
        place(videoPlaces),
        { key: "name", label: "Naam", type: "text", max: 60 },
        { key: "role", label: "Functie en plaats", type: "text", max: 80, help: "Bijv. ‘Promotor in Groningen’." },
        { key: "quote", label: "Korte quote (optioneel)", type: "textarea", max: 200, rows: 2 },
        { key: "transcript", label: "Uitgeschreven tekst (optioneel)", type: "textarea", max: 3000, rows: 5, help: "Voor wie de video niet kan afspelen of horen. Staat onder ‘Lees wat er gezegd wordt’." },
      ] },
      background,
    ],
    defaults: { background: "dark" },
  },
  testimonials: {
    label: "Testimonials",
    description: "Toont gepubliceerde testimonials. Wordt automatisch verborgen als er geen zijn.",
    category: "Collecties",
    fields: [title, intro, background],
  },
  contactDetails: {
    label: "Contactgegevens",
    description: "Toont e-mail, telefoon en adres uit Instellingen.",
    category: "Contact",
    fields: [title, intro, background],
  },
} satisfies Record<string, BlockDef>;

export type BlockType = keyof typeof blockDefs;

export type Section = {
  id: string;
  type: BlockType;
  hidden: boolean;
  data: Values;
};

export function isBlockType(value: unknown): value is BlockType {
  return typeof value === "string" && value in blockDefs;
}

export function blockDefaults(type: BlockType): Values {
  const def: BlockDef = blockDefs[type];
  return { ...defaultsFor(def.fields), ...(def.defaults ?? {}) };
}
