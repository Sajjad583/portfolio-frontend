import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";

/* Self-hosted Google fonts. The stylesheets refer to them through these CSS variables. */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono",
  display: "swap",
});

export const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const fontVariables = `${archivo.variable} ${mono.variable} ${serif.variable}`;
