/**
 * The places on the site that wait for a photo of our own, with what should be on it. A file with the same name in
 * fotos/ takes over from the drawing in fotos/voorbeeld; the list for whoever takes the photos is fotos/LEESMIJ.md.
 */
export const photoPlaces = {
  "portret-1": "Portret van een collega",
  "portret-2": "Portret van een collega",
  "portret-3": "Portret van een collega",
  "portret-4": "Portret van een collega",
  "portret-5": "Portret van een collega",
  "portret-6": "Portret van een collega",
  "portret-7": "Portret van een collega",
  "portret-8": "Portret van een collega",
  team: "Het hele team bij elkaar",
  gesprek: "Een gesprek op straat",
  promotor: "Een gesprek op locatie",
  straatwerving: "Een gesprek in de winkelstraat",
  events: "Collega's bij een stand",
  teamleider: "Een teamleider met het team",
  "werk-1": "Het team gaat samen op pad",
  "werk-2": "In gesprek op locatie",
  "werk-3": "Met een stand op een event",
  "werk-4": "Het team na een werkdag",
  solliciteren: "Iemand solliciteert",
  contact: "De collega die je belt",
  kennismaken: "Een gesprek met koffie",
  training: "Een training",
} as const;

/** The same for videos, upright like the screen of a phone. */
export const videoPlaces = {
  "video-1": "Een promotor vertelt",
  "video-2": "Een collega vertelt",
  "video-3": "Een teamleider vertelt",
  werkdag: "Een werkdag in beeld",
} as const;

export type PhotoPlace = keyof typeof photoPlaces;

/** What the drawings of a vacancy show, by the name in its address. */
export function vacancyPlaces(slug: string): { photo: PhotoPlace; video: keyof typeof videoPlaces } {
  if (slug.startsWith("event")) return { photo: "events", video: "video-1" };
  if (slug.startsWith("straat")) return { photo: "straatwerving", video: "video-2" };
  if (slug.startsWith("teamleider")) return { photo: "teamleider", video: "video-3" };
  return { photo: "promotor", video: "video-1" };
}
