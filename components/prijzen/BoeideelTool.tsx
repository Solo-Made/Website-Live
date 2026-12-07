"use client";

import { useState } from "react";
import { nl, eur } from "@/lib/kozijn-tarieven";
import { LIJST, LIJST_TYPES, BOEIDEEL_M1, GRENS_M1_CM, FINE_STANDAARD, type LijstType } from "@/lib/tarieven";

// Boeidelen en gootlijsten: de app rekent per m² (lengte × hoogte, bij een
// gootlijst hoogte + diepte), keer het aantal. De prijs per strekkende meter
// is het totaal gedeeld door de totale lengte.
// Tarieven en voorbeeldhoogtes: lib/tarieven.ts.

const num = (v: string) => {
  const n = parseFloat(String(v).replace(",", "."));
  return isNaN(n) || n < 0 ? 0 : n;
};

export default function BoeideelTool() {
  const [type, setType] = useState<LijstType>("boeideel");
  const [lengte, setLengte] = useState("800");
  const [hoogte, setHoogte] = useState<Record<LijstType, string>>(
    Object.fromEntries(LIJST_TYPES.map((k) => [k, String(LIJST[k].hoogteCm)])) as Record<LijstType, string>
  );
  const [aantal, setAantal] = useState("1");
  const [lagen, setLagen] = useState<1 | 2>(2);

  const t = LIJST[type];
  const n = Math.max(0, Math.round(num(aantal)));
  const m1 = (num(lengte) / 100) * n;
  const maatCm = num(hoogte[type]);
  const m2 = m1 * (maatCm / 100);
  // Boeideel tot 30 cm: per strekkende meter. Hoger, of een gootlijst: per m².
  const perMeter = type === "boeideel" && maatCm <= GRENS_M1_CM;
  const tarief = perMeter ? (lagen === 1 ? BOEIDEEL_M1.l1 : BOEIDEEL_M1.l2) : lagen === 1 ? t.l1 : t.l2;
  const totaal = perMeter ? m1 * tarief : m2 * tarief;
  const perM1 = m1 > 0 ? totaal / m1 : 0;

  return (
    <div className="om">
      <div className="om-in">
        <p className="om-step">1. Kies het type boeideel of gootlijst</p>
        <div className="om-chips" role="group" aria-label="Type lijst">
          {LIJST_TYPES.map((k) => (
            <button key={k} type="button" className={k === type ? "on" : ""} aria-pressed={k === type} onClick={() => setType(k)}>
              {LIJST[k].label}
            </button>
          ))}
        </div>

        <p className="om-step">2. Maat en aantal</p>
        <p className="om-hint">Meet de lengte langs de dakrand. {type === "boeideel" ? "Bij een boeideel meet je de hoogte." : "Bij een gootlijst met overstek meet je hoogte en diepte."} Meerdere gelijke lijsten? Vul het aantal in.</p>
        <label className="om-field">
          <span>Lengte</span>
          <span className="om-input">
            <input type="number" inputMode="numeric" min={0} value={lengte} onChange={(e) => setLengte(e.target.value)} />
            <span>cm</span>
          </span>
        </label>
        <label className="om-field">
          <span>{t.maat}</span>
          <span className="om-input">
            <input type="number" inputMode="numeric" min={0} value={hoogte[type]} onChange={(e) => setHoogte({ ...hoogte, [type]: e.target.value })} />
            <span>cm</span>
          </span>
        </label>
        <label className="om-field">
          <span>Aantal</span>
          <span className="om-input">
            <input type="number" inputMode="numeric" min={1} value={aantal} onChange={(e) => setAantal(e.target.value)} />
            <span>st.</span>
          </span>
        </label>

        <p className="om-step">3. Lagen</p>
        <div className="om-seg om-seg-w" role="group" aria-label="Aantal lagen">
          {([1, 2] as const).map((k) => (
            <button key={k} type="button" className={k === lagen ? "on" : ""} aria-pressed={k === lagen} onClick={() => setLagen(k)}>
              {k === 1 ? "1 laag" : "2 lagen"}
            </button>
          ))}
        </div>
      </div>

      <div className="om-out" aria-live="polite">
        <p className="om-res-lbl">Prijs per strekkende meter</p>
        <p className="om-res">{eur(perM1)}</p>
        <div className="om-sum">
          <span>{perMeter ? "Lengte" : `Lengte × ${t.maat.toLowerCase()}`}</span>
          <span>{perMeter ? `${nl(m1)} m¹` : `${nl(m1)} m¹ · ${nl(m2)} m²`}</span>
        </div>
        <div className="om-sum">
          <span>{perMeter ? BOEIDEEL_M1.label : t.label}, {lagen === 1 ? "1 laag" : "2 lagen"}</span>
          <span>{eur(tarief)} per {perMeter ? "m¹" : "m²"}</span>
        </div>
        <div className="om-sum om-sum-tot">
          <span>Totaal</span>
          <span>{eur(totaal)}</span>
        </div>
        <p className="om-hoe">{perMeter ? "Een boeideel tot 30 cm reken je per strekkende meter." : "Hoger dan 30 cm, of een gootlijst: dan reken je per m². Het totaal gedeeld door de lengte is je prijs per meter."}</p>
        <p className="om-fine">{FINE_STANDAARD} De maat is een voorbeeld; vul je eigen maat in.</p>
      </div>
    </div>
  );
}
