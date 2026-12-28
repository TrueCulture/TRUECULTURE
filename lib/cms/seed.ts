// The built-in website content in the CMS format: a recruitment funnel for new promotors. How to write, and which words
// to leave out, is in CLAUDE.md.
// Used to fill an empty database and as a fallback while no database is configured. Databases filled
// with an older version are brought up to date by a content migration (see drizzle/content).
import { cta, pageLink } from "./fields";
import type { Section } from "./blocks";
import type {
  CaseDoc,
  FormsConfig,
  Footer,
  Navigation,
  PageDoc,
  Seo,
  ServiceDoc,
  Settings,
  TestimonialDoc,
  Theme,
} from "./documents";

export const SEED_IDS = {
  home: "6a1b7c00-0000-4000-8000-000000000001",
  vacatures: "6a1b7c00-0000-4000-8000-000000000002",
  zoWerktHet: "6a1b7c00-0000-4000-8000-000000000003",
  overOns: "6a1b7c00-0000-4000-8000-000000000004",
  solliciteren: "6a1b7c00-0000-4000-8000-000000000005",
  privacy: "6a1b7c00-0000-4000-8000-000000000006",
  settings: "6a1b7c00-0000-4000-8000-000000000101",
  navigation: "6a1b7c00-0000-4000-8000-000000000102",
  footer: "6a1b7c00-0000-4000-8000-000000000103",
  forms: "6a1b7c00-0000-4000-8000-000000000104",
  theme: "6a1b7c00-0000-4000-8000-000000000105",
} as const;

const serviceIds = [
  "6a1b7c00-0000-4000-8000-000000000201",
  "6a1b7c00-0000-4000-8000-000000000202",
  "6a1b7c00-0000-4000-8000-000000000203",
  "6a1b7c00-0000-4000-8000-000000000204",
];

const P = SEED_IDS;
// One primary action everywhere: the short application form.
const applyFast = cta("Solliciteer in 2 minuten", pageLink(P.solliciteren));
const applyNow = cta("Solliciteer direct", pageLink(P.solliciteren));

function seo(title: string, description: string): Seo {
  return { title, description, ogTitle: "", ogDescription: "", ogImage: null, canonical: "", noindex: false };
}

function section(id: string, type: Section["type"], data: Section["data"]): Section {
  return { id, type, hidden: false, data };
}

const closing = (id: string) =>
  section(id, "closingCta", {
    title: "Zin om te",
    highlight: "beginnen?",
    text: "Solliciteer in 2 minuten, zonder cv of motivatiebrief: dan bellen we je binnen 24 uur. Liever eerst een vraag stellen? App of bel ons op 06 42787443.",
    cta: applyFast,
  });

// The questions candidates ask before they dare to apply, answered honestly.
const faqItems = [
  {
    question: "Wat voor werk is het precies?",
    answer:
      "Je werkt als promotor op locatie, dus niet in de online marketing. Je spreekt mensen aan, maakt ze enthousiast voor een product of dienst van een van onze opdrachtgevers en helpt ze om klant te worden. Je gaat altijd met je team op pad.",
  },
  {
    question: "Hoeveel kan ik verdienen?",
    answer:
      "Je krijgt een vast uurloon, met provisie erbovenop. Wat je verdient, hangt af van je resultaat: bij 4 nieuwe klanten op een dag is dat bijvoorbeeld €320. Je vaste uurloon krijg je ook op een dag waarop je niks verkoopt. Hoe hoog het is, hangt af van je leeftijd. App of bel ons, dan vertellen we wat het voor jou is.",
  },
  {
    question: "Waar ga ik werken?",
    answer:
      "Op verschillende locaties in Groningen, Friesland en Drenthe, bijvoorbeeld in een winkelcentrum, en altijd met je team. We zijn gevestigd in Groningen. Op wat voor plekken je nog meer komt en waar je team verzamelt, vertellen we je in het eerste gesprek. Wil je het nu al weten? App of bel ons.",
  },
  {
    question: "Wanneer werk ik?",
    answer:
      "In principe kun je elke dag werken, dus ook in het weekend, van 9.00 tot 15.00 uur. Avonddiensten zijn eventueel ook mogelijk. Laat ons weten hoeveel dagen per week je beschikbaar bent, dan kijken we samen wat past.",
  },
  {
    question: "Kan ik dit als bijbaan doen?",
    answer: "Ja, ook naast je studie of een andere baan. Het kan vanaf 1 à 2 dagen per week.",
  },
  {
    question: "Heb ik ervaring nodig?",
    answer:
      "Nee. Je krijgt gratis training over gesprekken voeren en over het project waar je aan werkt. Wat je wel nodig hebt: energie, een open houding en zin om te leren.",
  },
  {
    question: "Hoe word ik hier goed in?",
    answer:
      "Je krijgt gratis training en coaching van ervaren collega's. Je leert hoe je mensen enthousiast maakt en overtuigt, ook als ze eerst twijfelen. En je team houdt je scherp en gemotiveerd.",
  },
  {
    question: "Hoe oud moet ik zijn?",
    answer:
      "In principe kun je vanaf 16 jaar bij ons beginnen. Jonger mag je volgens de wet maar beperkt werken. Tot je 18 bent, gelden er extra regels, vooral voor werktijden. Wat er voor jou kan, vertellen we je in het eerste gesprek.",
  },
  {
    question: "Voor welke opdrachtgevers werk ik?",
    answer: "We werken voor verschillende opdrachtgevers. Welke projecten er nu lopen, hoor je in het eerste gesprek.",
  },
  {
    question: "Hoe snel hoor ik iets?",
    answer:
      "Zodra we je gegevens hebben, bellen we je binnen 24 uur, ook in het weekend. Dat geldt ook als je ze appt: je naam, je woonplaats en hoeveel dagen per week je kunt werken.",
  },
];

const faq = (id: string, place = "contact") =>
  section(id, "faq", {
    title: "Goed om te weten",
    text: `<p>Staat je vraag er niet tussen? App of bel ons gerust. Of <a href="/solliciteren">solliciteer direct</a> en stel hem in het eerste gesprek.</p>`,
    items: faqItems,
    place,
  });

export type SeedPage = { id: string; systemKey: string | null; doc: PageDoc };

export function seedPages(): SeedPage[] {
  const home: PageDoc = {
    title: "Home",
    slug: "",
    seo: seo(
      "Bijbaan of fulltime als promotor in Noord-Nederland | True Culture",
      "€300+ per dag als promotor in Groningen, Friesland of Drenthe: een vast uurloon, met provisie erbovenop. Wat je verdient, hangt af van je resultaat.",
    ),
    sections: [
      section("home-hero", "hero", {
        eyebrow: "Vacatures in Groningen, Friesland en Drenthe",
        title: "€300+",
        highlight: "per dag",
        intro: "Bijbaan of fulltime als promotor. Je krijgt een vast uurloon, met provisie erbovenop. Wat je op een dag verdient, hangt af van je resultaat.",
        primaryCta: applyFast,
        trustPoints: ["Geen cv of ervaring nodig", "We bellen je binnen 24 uur"],
      }),
      section("home-earnings", "earnings", {
        title: "Zo kom je aan",
        highlight: "€300+ per dag",
        intro: "Worden er via jou mensen klant, dan krijg je daar provisie voor, boven op je vaste uurloon. Haal je je doel, dan komt er een bonus bij.",
        customers: 4,
        total: "€320",
        note: "Wat je verdient, hangt af van je resultaat. Je vaste uurloon krijg je ook op een dag waarop je niks verkoopt. Hoe hoog het is, hangt af van je leeftijd.",
        chatLabel: "App je leeftijd, dan hoor je jouw uurloon",
        chatMessage: "Hoi! Ik ben … jaar. Wat wordt mijn uurloon?",
        place: "gesprek",
      }),
      section("home-services", "servicesOverview", {
        title: "Met je team op pad",
        intro:
          "Je spreekt mensen aan, maakt ze enthousiast voor een product of dienst van een van onze opdrachtgevers en helpt ze om klant te worden. Je werkt nooit alleen.",
      }),
      section("home-photos", "photoStrip", {
        title: "Zo ziet het werk eruit",
        intro: "Op verschillende locaties, altijd met je team.",
        photos: [
          { image: null, place: "werk-1", caption: "Op pad met je team" },
          { image: null, place: "werk-2", caption: "In gesprek op locatie" },
          { image: null, place: "werk-3", caption: "Uitleg bij een stand" },
          { image: null, place: "werk-4", caption: "Samen na een werkdag" },
        ],
      }),
      section("home-statement", "statement", {
        text: "<p>Vind je het leuk om <strong>mensen te overtuigen</strong> en ga je <strong>voor resultaat</strong>? Dan zit je hier goed. Je krijgt gratis training en een gezellig team, met borrels en bedrijfsuitjes.</p>",
        place: "training",
      }),
      section("home-steps", "steps", {
        title: "Zo ga je aan de slag",
        cta: cta("Zo werkt het", pageLink(P.zoWerktHet)),
        items: [
          { title: "Solliciteer, app of bel", description: "Solliciteren duurt 2 minuten en kan zonder cv. App of bel je ons? Noem dan je naam, je woonplaats en hoeveel dagen per week je kunt werken." },
          { title: "Het eerste gesprek", description: "Zodra we je gegevens hebben, bellen we je binnen 24 uur, ook in het weekend. Je hoort hoe het werk eruitziet, op wat voor plekken je komt en wat je uurloon is." },
          { title: "Kennismaken", description: "We spreken af en kijken samen of het werk en het team bij je passen." },
          { title: "Je eerste dag", description: "Je begint met een training. Daarna ga je met je team op pad." },
        ],
        place: "kennismaken",
      }),
      section("home-videos", "videoStories", {
        title: "Hoor het van je collega's",
        intro: "Collega's vertellen in een minuut wat ze doen, wat het oplevert en hoe het team is.",
        items: [
          { video: null, poster: null, place: "video-1", name: "", role: "Promotor op locatie", quote: "", transcript: "" },
          { video: null, poster: null, place: "video-2", name: "", role: "Promotor in de stad", quote: "", transcript: "" },
          { video: null, poster: null, place: "video-3", name: "", role: "Teamleider", quote: "", transcript: "" },
        ],
        background: "dark",
      }),
      section("home-testimonials", "testimonials", {
        title: "Dit zegt ons team",
        intro: "Collega's vertellen hoe het is om hier te werken.",
      }),
      faq("home-faq"),
      closing("home-closing"),
    ],
  };

  const vacatures: PageDoc = {
    title: "Vacatures",
    slug: "vacatures",
    seo: seo(
      "Vacatures promotor in Noord-Nederland",
      "Bijbaan of fulltime als promotor op verschillende locaties in Groningen, Friesland en Drenthe. Vast uurloon met provisie erbovenop. Geen ervaring nodig.",
    ),
    sections: [
      section("vacatures-hero", "pageHero", {
        title: "Kies wat",
        highlight: "bij je past",
        intro:
          "Je gaat altijd met je team op pad, naar verschillende locaties in Groningen, Friesland en Drenthe. Je krijgt gratis training en een vast uurloon, met provisie erbovenop.",
      }),
      section("vacatures-list", "servicesDetailed", { pointsTitle: "Wat je doet", detailLabel: "Bekijk vacature" }),
      section("vacatures-usps", "valuesGrid", {
        title: "Waarom bij ons werken?",
        items: [
          { title: "Een vast uurloon, met provisie erbovenop", text: "Je bent in loondienst. Je vaste uurloon krijg je ook op een dag waarop je niks verkoopt. Wat je daarbovenop verdient, hangt af van je resultaat. Haal je je doel, dan komt er een bonus bij." },
          { title: "Gratis training en coaching", text: "Je leert hoe je een goed gesprek voert en mensen overtuigt, ook als ze eerst twijfelen. Onderweg krijg je tips van ervaren collega's." },
          { title: "Een gezellig team", text: "Je gaat samen op pad, helpt elkaar en viert samen de successen. Ook met bedrijfsuitjes en borrels." },
          { title: "Doorgroeimogelijkheden", text: "Haal je goede resultaten en help je graag anderen? Dan kun je doorgroeien naar teamleider." },
        ],
        secondaryCta: cta("Zo werkt het", pageLink(P.zoWerktHet)),
        primaryCta: applyNow,
        place: "werk-4",
      }),
      closing("vacatures-closing"),
    ],
  };

  const zoWerktHet: PageDoc = {
    title: "Zo werkt het",
    slug: "zo-werkt-het",
    seo: seo(
      "Zo werkt solliciteren",
      "Van sollicitatie tot eerste werkdag bij True Culture Marketing. Solliciteren duurt 2 minuten en kan zonder cv. Daarna bellen we je binnen 24 uur.",
    ),
    sections: [
      section("zo-werkt-het-hero", "pageHero", {
        title: "Van sollicitatie",
        highlight: "tot eerste werkdag",
        intro:
          "Solliciteren duurt 2 minuten en kan zonder cv. App of bel je ons liever? Dat kan ook.",
      }),
      section("zo-werkt-het-steps", "stepsDetailed", {
        resultLabel: "Voor jou",
        items: [
          {
            title: "Solliciteer, app of bel",
            detail:
              "Vul het korte formulier in. Een cv of motivatiebrief is niet nodig. App of bel je ons? Noem dan je naam, je woonplaats en hoeveel dagen per week je kunt werken.",
            outcome: "In 2 minuten geregeld",
            place: "solliciteren",
          },
          {
            title: "Het eerste gesprek",
            detail:
              "Zodra we je gegevens hebben, bellen we je binnen 24 uur, ook in het weekend. Je hoort hoe het werk eruitziet, op wat voor plekken je komt, wat je uurloon is en welke projecten er lopen.",
            outcome: "Je weet precies waar je aan begint",
            place: "contact",
          },
          {
            title: "Kennismaken",
            detail: "We spreken af en kijken samen of het werk en het team bij je passen.",
            outcome: "Je merkt of het klikt",
            place: "kennismaken",
          },
          {
            title: "Je eerste dag",
            detail:
              "Je begint met een training over gesprekken voeren en over het project waar je aan werkt. Daarna ga je met je team op pad.",
            outcome: "Je begint goed voorbereid",
            place: "training",
          },
        ],
      }),
      section("zo-werkt-het-day", "numberedCards", {
        title: "Zo ziet je werkdag eruit",
        background: "dark",
        items: [
          { title: "Samen van start", place: "werk-1", text: "Je begint de dag met je team. Je hoort waar jullie naartoe gaan en wat het plan is." },
          { title: "In gesprek", place: "werk-2", text: "Je spreekt mensen aan en maakt een praatje. Je vertelt over het aanbod, maakt ze enthousiast en helpt ze om klant te worden." },
          { title: "Samen afsluiten", place: "werk-4", text: "Aan het eind kijk je met je team terug: wat ging goed, wat kan beter en wat heb je verdiend? En natuurlijk een lekker drankje!" },
        ],
      }),
      section("zo-werkt-het-video", "imageText", {
        title: "Een dag mee met het team",
        body: "<p>Hoe ziet een werkdag eruit? In deze video neemt een collega je mee: van de start met het team tot het drankje aan het eind van de dag.</p>",
        image: null,
        video: null,
        poster: null,
        place: "werkdag",
        mediaAspect: "9/16",
        imagePosition: "right",
        cta: applyNow,
      }),
      faq("zo-werkt-het-faq"),
      closing("zo-werkt-het-closing"),
    ],
  };

  const overOns: PageDoc = {
    title: "Over ons",
    slug: "over-ons",
    seo: seo(
      "Over ons",
      "True Culture Marketing is een marketingbureau uit Groningen. Met ons team van promotors gaan we op pad in heel Noord-Nederland. Cultuur staat voorop.",
    ),
    sections: [
      section("over-hero", "pageHero", {
        title: "De naam zegt het al:",
        highlight: "cultuur voorop.",
        intro:
          "We zijn een marketingbureau uit Groningen. Met ons team van promotors gaan we op pad in het hele noorden, voor verschillende opdrachtgevers. We houden elkaar scherp en vieren elkaars successen.",
        place: "team",
      }),
      section("over-story", "storySplit", {
        title: "Gebouwd op mensen",
        body:
          "<p>Ons werk draait om gesprekken: je maakt mensen enthousiast en overtuigt ze. Dat lukt het best als je energie hebt, als je weet waar je over praat en als je je gesteund voelt door je team.</p>" +
          "<p>Daarom investeren we in onze mensen: in training, in coaching en in een sfeer waarin je jezelf kunt zijn. Ga je voor resultaat en help je graag anderen? Dan kun je bij ons doorgroeien.</p>",
        place: "werk-1",
      }),
      section("over-values", "valuesGrid", {
        title: "Onze principes",
        items: [
          { title: "Eerlijk", text: "We zijn eerlijk tegen de mensen die we spreken en tegen elkaar. Geen mooie praatjes, wel duidelijke afspraken." },
          { title: "Samen", text: "Je staat er nooit alleen voor. We gaan samen op pad, helpen elkaar en vieren samen de successen." },
          { title: "Groei", text: "Iedereen begint ergens. Daarom krijg je training en coaching. En haal je goede resultaten, dan kun je doorgroeien." },
          { title: "Plezier", text: "Hard werken mag leuk zijn. Een goede sfeer in het team is de basis van alles wat we doen." },
        ],
        place: "werk-2",
        secondaryCta: cta("Bekijk de vacatures", pageLink(P.vacatures)),
        primaryCta: applyNow,
      }),
      section("over-team", "team", {
        title: "Met wie je op pad gaat",
        people: [1, 2, 3, 4, 5, 6, 7].map((n) => ({ name: "", role: "", image: null, place: `portret-${n}` })),
        openText: "Hier kun jij staan",
        cta: applyNow,
      }),
      closing("over-closing"),
    ],
  };

  const solliciteren: PageDoc = {
    title: "Solliciteren",
    slug: "solliciteren",
    seo: seo(
      "Solliciteer in 2 minuten",
      "Solliciteer als promotor bij True Culture Marketing, als bijbaan of fulltime. Het duurt 2 minuten en kan zonder cv. Daarna bellen we je binnen 24 uur.",
    ),
    sections: [
      section("solliciteren-hero", "contactHero", {
        title: "Solliciteer in",
        highlight: "2 minuten",
        intro:
          "Vul je gegevens in, dan bellen we je binnen 24 uur. Je hoort hoe het werk eruitziet en wat je uurloon is.",
        bullets: ["Geen cv of motivatiebrief nodig", "Geen ervaring nodig: je krijgt gratis training", "Als bijbaan of fulltime"],
        whatsappLabel: "Eerst een vraag? App ons",
        formTitle: "Jouw gegevens",
        formIntro: "Een cv is niet nodig.",
        place: "contact",
      }),
      section("solliciteren-next", "numberedCards", {
        title: "Zo gaat het verder",
        items: [
          { title: "Het eerste gesprek", text: "We bellen je binnen 24 uur, ook in het weekend. Houd je telefoon bij de hand en stel al je vragen." },
          { title: "Kennismaken", text: "We spreken af en kijken samen of het werk en het team bij je passen." },
          { title: "Je eerste dag", text: "Je begint met een training. Daarna ga je met je team op pad." },
        ],
      }),
      // Without a photo: the same one is next to the form already.
      faq("solliciteren-faq", ""),
    ],
  };

  const privacyItems = [
    [
      "Welke gegevens verwerken we",
      "Als je solliciteert, verwerken we de gegevens die je zelf invult: je naam, telefoonnummer, e-mailadres, woonplaats, beschikbaarheid en eventueel je bericht. Ook slaan we op via welke campagne of website je bij ons terechtkwam, zodat we weten welke kanalen werken. Stuur je je sollicitatie via WhatsApp of e-mail, dan ontvangen we dezelfde gegevens daar.",
    ],
    [
      "Waarvoor gebruiken we ze",
      "We gebruiken je gegevens alleen voor je sollicitatie: om contact met je op te nemen, een kennismaking te plannen en te kijken of het werk bij je past. We delen ze niet met onze opdrachtgevers of andere derden, tenzij de wet ons daartoe verplicht. Voor het bewaren van de gegevens en het versturen van e-mail werken we met dienstverleners die je gegevens alleen in onze opdracht verwerken.",
    ],
    [
      "Hoe lang bewaren we ze",
      "We bewaren je sollicitatie tot uiterlijk vier weken na afloop van de sollicitatieprocedure. Sollicitaties die in onze website zijn opgeslagen, worden na twee maanden automatisch verwijderd. Willen we je gegevens langer bewaren voor een toekomstige vacature, dan vragen we je eerst om toestemming (maximaal een jaar). Kom je bij ons werken, dan nemen we je gegevens op in je personeelsdossier.",
    ],
    [
      "Cookies",
      "Op trueculture.nl gebruiken we geen tracking- of marketingcookies. Kom je via een advertentie of link binnen, dan onthoudt je browser tijdelijk (alleen zolang het tabblad open is) via welke campagne je kwam. Die informatie sturen we alleen mee als je solliciteert. Op onze vacaturesite werk.trueculture.nl meten we wel hoe de pagina's worden gebruikt, zodat we ze kunnen verbeteren. Daarvoor plaatsen we twee eigen cookies: één met een willekeurig nummer (90 dagen) en één die onthoudt via welke link je kwam (tot je de browser sluit). In die meting staat geen naam, e-mailadres of IP-adres, en we bewaren haar 12 maanden. Vraagt je browser om niet gevolgd te worden, dan meten we niets en plaatsen we geen cookies. Je kunt de meting ook zelf uitzetten, onderaan elke pagina van de vacaturesite: dan onthoudt één cookie een jaar lang alleen die keuze.",
    ],
    [
      "Jouw rechten",
      "Je hebt het recht om je gegevens in te zien, te laten corrigeren of te laten verwijderen. Neem daarvoor contact met ons op. Ben je het niet eens met hoe we met je gegevens omgaan, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.",
    ],
    ["Wijzigingen", "We kunnen deze privacyverklaring aanpassen. De meest actuele versie staat altijd op deze pagina."],
  ];

  const privacy: PageDoc = {
    title: "Privacyverklaring",
    slug: "privacy",
    seo: seo("Privacyverklaring", "Lees hoe True Culture Marketing omgaat met de gegevens van sollicitanten en bezoekers."),
    sections: [
      section("privacy-hero", "pageHero", {
        title: "Privacyverklaring",
        highlight: "",
        intro:
          "True Culture Marketing gaat zorgvuldig om met je persoonsgegevens. Hieronder lees je welke gegevens we verwerken als je solliciteert, waarom we dat doen en hoe lang we ze bewaren.",
      }),
      section("privacy-cards", "textCards", {
        items: privacyItems.map(([title, text]) => ({ title, body: `<p>${text}</p>` })),
      }),
    ],
  };

  return [
    { id: P.home, systemKey: "home", doc: home },
    { id: P.vacatures, systemKey: null, doc: vacatures },
    { id: P.zoWerktHet, systemKey: null, doc: zoWerktHet },
    { id: P.overOns, systemKey: null, doc: overOns },
    { id: P.solliciteren, systemKey: null, doc: solliciteren },
    { id: P.privacy, systemKey: null, doc: privacy },
  ];
}

type Role = Pick<
  ServiceDoc,
  "title" | "anchor" | "jobTitle" | "short" | "description" | "points" | "requirements" | "offer" | "payText" | "videoCaption"
>;

const fieldOffer = [
  "Een baan in loondienst, als bijbaan of fulltime",
  "Een vast uurloon, met provisie erbovenop",
  "Een bonus als je je doel haalt",
  "Gratis training en coaching van ervaren collega's",
  "Een gezellig team, met bedrijfsuitjes en borrels",
  "Doorgroeimogelijkheden",
];

// An age limit has to come with its reason.
const fieldRequirements = [
  "Je spreekt goed Nederlands",
  "In principe ben je 16 jaar of ouder: jonger mag je volgens de wet maar beperkt werken",
  "Geen ervaring of cv nodig",
];

const firstCall =
  "In het eerste gesprek vertellen we je op wat voor plekken je nog meer komt en welke projecten er nu lopen.\n\nIedereen is welkom: vrouw, man of x.";

const roles: Role[] = [
  {
    title: "Promotor op locatie",
    anchor: "promotor",
    jobTitle: "Promotor op locatie",
    short: "Elke dag een andere plek. Je begint een praatje en maakt mensen enthousiast.",
    description: [
      "Als promotor ga je met je team op pad naar verschillende locaties, bijvoorbeeld een winkelcentrum. Je spreekt mensen aan, maakt ze enthousiast voor een product of dienst van een van onze opdrachtgevers en helpt ze om klant te worden.",
      "Vind je het leuk om mensen te overtuigen en ga je voor resultaat? Dan zit je hier goed. Je krijgt gratis training en coaching, en je werkt nooit alleen.",
      firstCall,
    ].join("\n\n"),
    points: [
      "Met je team op pad naar verschillende locaties",
      "Mensen aanspreken en enthousiast maken",
      "Vertellen over het aanbod van een van onze opdrachtgevers en vragen beantwoorden",
      "Mensen overtuigen en helpen om klant te worden",
    ],
    requirements: [
      "Energie, een open houding en zin om te leren",
      "Je durft mensen aan te spreken en vindt het leuk om ze te overtuigen",
      "Je gaat voor resultaat",
      ...fieldRequirements,
    ],
    offer: fieldOffer,
    payText: "Vast uurloon plus provisie",
    videoCaption: "Een collega over het werk op locatie",
  },
  {
    title: "Promotor in de stad",
    anchor: "straatwerving",
    jobTitle: "Promotor in de stad",
    short: "Je spreekt voorbijgangers aan, maakt ze nieuwsgierig en helpt ze om klant te worden.",
    description: [
      "Je staat met je team op drukke plekken in de stad, bijvoorbeeld in een winkelcentrum. Je spreekt voorbijgangers aan, maakt ze enthousiast voor een product of dienst van een van onze opdrachtgevers en helpt ze om klant te worden. Elke dag kom je op een andere plek.",
      "Stap je makkelijk op mensen af en ga je voor resultaat? Dan zit je hier goed. Hoe je ze overtuigt, leer je in onze gratis training. En je werkt nooit alleen.",
      firstCall,
    ].join("\n\n"),
    points: [
      "Met je team naar drukke plekken in de stad",
      "Voorbijgangers aanspreken en enthousiast maken",
      "Vertellen over het aanbod van een van onze opdrachtgevers",
      "Mensen overtuigen en helpen om klant te worden",
    ],
    requirements: [
      "Energie, een open houding en zin om te leren",
      "Je durft voorbijgangers aan te spreken en vindt het leuk om ze te overtuigen",
      "Je gaat voor resultaat",
      ...fieldRequirements,
    ],
    offer: fieldOffer,
    payText: "Vast uurloon plus provisie",
    videoCaption: "Een collega over het werk in de stad",
  },
  {
    title: "Promotor bij een stand",
    anchor: "events-en-in-store",
    jobTitle: "Promotor bij een stand",
    short: "Je ontvangt mensen bij een stand, geeft uitleg en beantwoordt hun vragen.",
    description: [
      "Je staat met je team bij een stand, steeds op een andere locatie. Mensen komen naar je toe, of jij stapt op ze af. Je maakt ze enthousiast voor een product of dienst van een van onze opdrachtgevers, beantwoordt hun vragen en helpt ze om klant te worden.",
      "Hou je van drukte en afwisseling, en vind je het leuk om mensen te overtuigen? Dan zit je hier goed. Je krijgt gratis training en coaching, en je werkt nooit alleen.",
      firstCall,
    ].join("\n\n"),
    points: [
      "Mensen ontvangen bij een stand",
      "Uitleg geven over het aanbod van een van onze opdrachtgevers",
      "Vragen beantwoorden en mensen enthousiast maken",
      "Mensen overtuigen en helpen om klant te worden",
    ],
    requirements: [
      "Energie, een open houding en zin om te leren",
      "Je houdt van drukte en afwisseling",
      "Je geeft graag uitleg en vindt het leuk om mensen te overtuigen",
      ...fieldRequirements,
    ],
    offer: fieldOffer,
    payText: "Vast uurloon plus provisie",
    videoCaption: "Een collega over het werk bij een stand",
  },
  {
    title: "Teamleider",
    anchor: "teamleider",
    jobTitle: "Teamleider",
    short: "Haal je goede resultaten en help je graag anderen? Dan kun je doorgroeien naar teamleider.",
    description: [
      "Ben je een tijd bij ons en haal je goede resultaten? Dan kun je doorgroeien naar teamleider. Je coacht je eigen team, helpt nieuwe collega's op weg en zorgt dat iedereen met zin op pad gaat.",
      "Werk je nog niet bij ons? Dan begin je als promotor.",
    ].join("\n\n"),
    points: ["Je eigen team coachen", "Nieuwe collega's inwerken", "Zorgen dat iedereen met zin op pad gaat"],
    requirements: [
      "Je werkt al een tijd bij ons en haalt goede resultaten",
      "Je helpt graag anderen om beter te worden",
      "Je bent een voorbeeld voor je team",
    ],
    offer: ["Je eigen team en meer verantwoordelijkheid", "Ervaring in leidinggeven", "Een gezellig team, met bedrijfsuitjes en borrels"],
    payText: "Loon in overleg",
    videoCaption: "Een teamleider over het werk",
  },
];

// The company is based in Groningen and works throughout these provinces; places elsewhere are not confirmed.
const northernProvinces = [
  { city: "Groningen", region: "Groningen" },
  { city: "", region: "Friesland" },
  { city: "", region: "Drenthe" },
];

export function seedServices(): { id: string; doc: ServiceDoc }[] {
  return roles.map((role, i) => ({
    id: serviceIds[i],
    doc: {
      ...role,
      points: [...role.points],
      requirements: [...role.requirements],
      offer: [...role.offer],
      employmentType: "PART_TIME,FULL_TIME",
      salary: { min: 0, max: 0, unit: "DAY" },
      // Team leader is a step up for colleagues, not an opening for outsiders: without a place it is not sent to Google as a vacancy.
      locations: role.anchor === "teamleider" ? [] : northernProvinces.map((l) => ({ ...l })),
      image: null,
      video: null,
      videoPoster: null,
      cta: applyNow,
      seo: seo("", role.anchor === "teamleider" ? "" : `${role.short} Vast uurloon met provisie erbovenop. Geen cv of ervaring nodig.`),
    },
  }));
}

export function seedCases(): { id: string; doc: CaseDoc }[] {
  return [];
}

export function seedTestimonials(): { id: string; doc: TestimonialDoc }[] {
  return [];
}

export function seedSettings(): Settings {
  return {
    siteName: "True Culture Marketing",
    siteUrl: "",
    titleSuffix: "| True Culture Marketing",
    defaultDescription:
      "€300+ per dag als promotor in Noord-Nederland: een vast uurloon, met provisie erbovenop. Wat je verdient, hangt af van je resultaat. Geen cv nodig.",
    ogImage: null,
    allowIndexing: true,
    // Off, so applicants do not see what is still missing: a drawing stands there without a note, and rows with nothing
    // but drawings stay away. A photo in fotos/ shows up by itself.
    showMediaPlaceholders: false,
    company: { legalName: "", kvk: "", vat: "", address: "" },
    contact: {
      email: "info@trueculture.nl",
      phone: "+31 6 42787443",
      whatsapp: "+31 6 42787443",
      whatsappMessage: "Hoi! Ik wil graag meer weten over werken bij True Culture.",
      whatsappVacancyMessage: "Hoi! Ik wil graag meer weten over de vacature {vacature}.",
      whatsappLabel: "App ons",
    },
    socials: [],
  };
}

export function seedNavigation(): Navigation {
  const item = (label: string, pageId: string) => ({ label, link: pageLink(pageId), visible: true, children: [] });
  return {
    items: [item("Vacatures", P.vacatures), item("Zo werkt het", P.zoWerktHet), item("Over ons", P.overOns)],
    cta: {
      label: "Solliciteer direct",
      mobileLabel: "Solliciteer nu",
      link: pageLink(P.solliciteren),
      visible: true,
      mobileSticky: true,
    },
  };
}

export function seedFooter(): Footer {
  const link = (label: string, pageId: string) => ({ label, link: pageLink(pageId), visible: true });
  return {
    text: "Marketingbureau uit Groningen. Met ons team van promotors gaan we op pad in heel Noord-Nederland.",
    links: [
      link("Home", P.home),
      link("Vacatures", P.vacatures),
      link("Zo werkt het", P.zoWerktHet),
      link("Over ons", P.overOns),
      link("Solliciteren", P.solliciteren),
    ],
    showContact: true,
    showSocials: true,
    legalLinks: [link("Privacyverklaring", P.privacy)],
    copyright: "© {jaar} True Culture Marketing",
  };
}

export function seedForms(): FormsConfig {
  return {
    recipientEmail: "",
    storeSubmissions: true,
    retentionDays: 60,
    labels: {
      name: "Naam",
      namePlaceholder: "Je voor- en achternaam",
      phone: "Telefoonnummer",
      phonePlaceholder: "06 12345678",
      email: "E-mailadres",
      emailPlaceholder: "naam@voorbeeld.nl",
      city: "Woonplaats",
      cityPlaceholder: "Bijv. Groningen",
      availability: "Hoeveel dagen per week wil je werken?",
      availabilityPlaceholder: "Kies wat bij je past",
      vacancy: "Welke vacature spreekt je het meest aan?",
      vacancyNone: "Nog geen voorkeur",
      message: "Wil je nog iets kwijt? (optioneel)",
      messagePlaceholder: "Bijv. vanaf wanneer je kunt beginnen of wat je graag wilt weten.",
      submit: "Verstuur sollicitatie",
      sending: "Versturen…",
    },
    availabilityOptions: ["1 à 2 dagen per week", "3 à 4 dagen per week", "Fulltime", "Weet ik nog niet"],
    messages: {
      successTitle: "Gelukt!",
      success: "Je sollicitatie is binnen. We bellen je binnen 24 uur, ook in het weekend. Houd je telefoon bij de hand!",
      invalid: "Controleer de gemarkeerde velden.",
      nameError: "Vul je naam in.",
      phoneError: "Vul een geldig telefoonnummer in, bijv. 06 12345678.",
      emailError: "Vul een geldig e-mailadres in.",
      cityError: "Vul je woonplaats in.",
      availabilityError: "Kies hoeveel dagen je wilt werken.",
      rateLimited: "Je hebt het formulier net al een paar keer verstuurd. Probeer het over een paar minuten opnieuw.",
      failed: "Er ging iets mis bij het versturen. Probeer het later opnieuw.",
      notConfigured: "Het sollicitatieformulier is nog niet volledig ingesteld. Probeer het later opnieuw.",
    },
    privacyNote: `<p>We gebruiken je gegevens alleen voor je sollicitatie. Lees onze <a href="/privacy">privacyverklaring</a>.</p>`,
  };
}

export function seedTheme(): Theme {
  return {
    colors: {
      accent: "#fece00",
      accentHover: "#ffda3d",
      onAccent: "#050505",
      ink: "#050505",
      paper: "#ffffff",
      mist: "#f2efe8",
    },
    brand: { logo: null, favicon: null },
  };
}
