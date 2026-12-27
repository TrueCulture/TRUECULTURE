import { Archivo, Archivo_Narrow } from "next/font/google";

// One family: Archivo for everything, and its narrow italic for the words with a stroke of marker.
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap" });
const narrow = Archivo_Narrow({ variable: "--font-archivo-narrow", subsets: ["latin"], weight: "700", style: "italic", display: "swap" });

export const fontVariables = `${archivo.variable} ${narrow.variable}`;
