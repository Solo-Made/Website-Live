// Standaardtarieven waarmee een nieuw Calcuu-account start, excl. btw.
// Geen marktprijs: de schilder zet in de app zijn eigen prijzen.
//
// Bron: calcuu-backend src/modules/pricing/pricing.service.ts,
// getDefaultPaintItemsData() (stand 17 nov 2026, commit 2d86a2e).
// l1 = pricePerCoat1 (1 laag), l2 = pricePerCoat2 (2 lagen).
//
//   Deuren buiten (OUTSIDE, door, m²)   r. 606, 607, 608, 612, 613
//   Deuren binnen (INSIDE, door, m²)    r. 667, 668, 669, 671, 672
//   Deurkozijn binnen (door/frame, m¹)  r. 659
//   Boeidelen en gootlijsten (OUTSIDE, fascia type1–type4, m²)  r. 588–591
//     "Windveer & Waterbord" (type6, r. 595) staat nog niet in de app en is
//     daarom weggelaten.
//   Wanden, plafond, plinten (INSIDE)   r. 663, 662, 664
//
// Labels volgen de app (calcuu-frontend assets/lang/nl-NL.json en
// exterior_drawings/.../gutter/gutter_choice.dart voor de boeideel-types en
// hun voorbeeldmaten).

export type Tarief = { label: string; l1: number; l2: number };

export type DeurType = "vlak" | "ruit1" | "ruit2" | "ruiten" | "paneel";
export const DEUR_TYPES: DeurType[] = ["vlak", "ruit1", "ruit2", "ruiten", "paneel"];

// per m² geschilderd deurvlak
export const DEUR: Record<"binnen" | "buiten", Record<DeurType, Tarief>> = {
  binnen: {
    vlak: { label: "Deur vlak", l1: 30, l2: 40 },
    ruit1: { label: "Een ruit", l1: 35, l2: 50 },
    ruit2: { label: "Twee ruiten", l1: 40, l2: 60 },
    ruiten: { label: "Meerdere ruiten", l1: 45, l2: 65 },
    paneel: { label: "Paneeldeur", l1: 65, l2: 85 },
  },
  buiten: {
    vlak: { label: "Deur vlak", l1: 30, l2: 40 },
    ruit1: { label: "Een ruit", l1: 35, l2: 50.5 },
    ruit2: { label: "Twee ruiten", l1: 40, l2: 58 },
    ruiten: { label: "Meerdere ruiten", l1: 45, l2: 65 },
    paneel: { label: "Paneeldeur", l1: 50, l2: 69 },
  },
};

// per m¹
export const DEURKOZIJN_BINNEN: Tarief = { label: "Deurkozijn binnen", l1: 11, l2: 15 };

export type LijstType = "boeideel" | "geprofileerd" | "gootZonder" | "gootMet";
export const LIJST_TYPES: LijstType[] = ["boeideel", "geprofileerd", "gootZonder", "gootMet"];

// per m² (lengte × hoogte, bij een gootlijst hoogte + diepte). hoogteCm is de
// voorbeeldmaat die de app bij dit type invult.
export const LIJST: Record<LijstType, Tarief & { hoogteCm: number; maat: string }> = {
  boeideel: { label: "Boeideel", l1: 35, l2: 50, hoogteCm: 25, maat: "Hoogte" },
  geprofileerd: { label: "Geprofileerde gootlijst", l1: 50, l2: 65, hoogteCm: 100, maat: "Hoogte + diepte" },
  gootZonder: { label: "Gootlijst zonder klossen", l1: 30, l2: 46, hoogteCm: 50, maat: "Hoogte + diepte" },
  gootMet: { label: "Gootlijst met klossen", l1: 42, l2: 57, hoogteCm: 50, maat: "Hoogte + diepte" },
};

// Boeideel tot 30 cm hoog: per strekkende meter (m¹). Daarboven per m² (LIJST).
// 2 lagen: € 25 per m¹, opgegeven door Patrik (7 dec 2026). 1 laag: zelfde
// verhouding als het m²-tarief (35/50), nog te bevestigen.
export const BOEIDEEL_M1: Tarief = { label: "Boeideel tot 30 cm", l1: 17.5, l2: 25 };
export const GRENS_M1_CM = 30;

// per m²
export const WANDEN: Tarief = { label: "Wanden", l1: 10, l2: 15 };
export const PLAFOND: Tarief = { label: "Plafond", l1: 11, l2: 16 };
// per m¹
export const PLINTEN: Tarief = { label: "Plinten", l1: 7, l2: 10 };
// per m¹, buiten, kozijndikte 10–20 cm (r. 643; ook in lib/kozijn-tarieven.ts)
export const KOZIJN_BUITEN: Tarief = { label: "Kozijn buiten, 10–20 cm", l1: 6.8, l2: 15.3 };

export const FINE_STANDAARD =
  "Standaardprijzen in de Calcuu-app, excl. btw. Je past ze altijd aan naar je eigen prijzen.";
