// Standaardtarieven van een nieuw Calcuu-account, buitenwerk, 2 lagen, excl. btw.
// Bron: calcuu-backend src/modules/pricing/pricing.service.ts
// (getDefaultPaintItemsData, pricePerCoat2, spaceType OUTSIDE):
//   window fixed 10-20 cm 17 · casement 10-20 cm 17,50 · tilt_turn 10-20 cm 17,50 (m¹)
//   glazing_bar 14,60 (m¹) · frames 10-20 cm 15,30 (m¹) · woodensheet type2 Rabatdelen 55 (m²)
// Rekenregels volgen calcuu-frontend kozijn_berekening.dart.
// Eén bron voor de rekentool op de homepage en de prijspagina's.

export type Raam = "vast" | "draai" | "kiep";

export const RAAM: Record<Raam, { label: string; t: number }> = {
  vast: { label: "Vast raam", t: 17.0 },
  draai: { label: "Draairaam", t: 17.5 },
  kiep: { label: "Draai-kiepraam", t: 17.5 },
};
export const T_KOZIJN = 15.3; // m¹, kozijndikte 10–20 cm
export const T_ROEDE = 14.6; // m¹
export const T_RABAT = 55.0; // m²

export const nl = (n: number) => n.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const eur = (n: number) => "€ " + nl(n);
