"use client";

import { useState } from "react";
import { nl, eur } from "@/lib/kozijn-tarieven";

// Rekent een stukprijs om naar een prijs per m² of per m¹.
// m² = breedte × hoogte (× aantal kanten); m¹ = de omtrek die je schildert.
type Id = "deur" | "deurkozijn" | "raamkozijn" | "plafond" | "boeideel";

type Onderdeel = {
  label: string;
  eenheid: "m²" | "m¹";
  maten: { key: string; label: string; cm: number }[];
  kanten?: boolean;
  prijs: number;
  hoe: string;
  reken: (m: Record<string, number>, kanten: number) => number;
};

const ONDERDELEN: Record<Id, Onderdeel> = {
  deur: {
    label: "Binnendeur",
    eenheid: "m²",
    maten: [
      { key: "b", label: "Breedte", cm: 83 },
      { key: "h", label: "Hoogte", cm: 211 },
    ],
    kanten: true,
    prijs: 150,
    hoe: "Breedte × hoogte, keer het aantal kanten dat je schildert.",
    reken: (m, k) => m.b * m.h * k,
  },
  deurkozijn: {
    label: "Deurkozijn",
    eenheid: "m¹",
    maten: [
      { key: "b", label: "Breedte", cm: 88 },
      { key: "h", label: "Hoogte", cm: 215 },
    ],
    prijs: 100,
    hoe: "Twee stijlen en de bovendorpel: 2 × hoogte + breedte.",
    reken: (m) => 2 * m.h + m.b,
  },
  raamkozijn: {
    label: "Raamkozijn",
    eenheid: "m¹",
    maten: [
      { key: "b", label: "Breedte", cm: 120 },
      { key: "h", label: "Hoogte", cm: 140 },
    ],
    prijs: 0,
    hoe: "De hele omtrek: 2 × (breedte + hoogte).",
    reken: (m) => 2 * (m.b + m.h),
  },
  plafond: {
    label: "Plafond",
    eenheid: "m²",
    maten: [
      { key: "b", label: "Lengte", cm: 400 },
      { key: "h", label: "Breedte", cm: 300 },
    ],
    prijs: 0,
    hoe: "Lengte × breedte van de ruimte.",
    reken: (m) => m.b * m.h,
  },
  boeideel: {
    label: "Boeideel",
    eenheid: "m¹",
    maten: [{ key: "b", label: "Lengte", cm: 800 }],
    prijs: 0,
    hoe: "De lengte van het boeideel.",
    reken: (m) => m.b,
  },
};

const IDS = Object.keys(ONDERDELEN) as Id[];

const num = (v: string) => {
  const n = parseFloat(String(v).replace(",", "."));
  return isNaN(n) || n < 0 ? 0 : n;
};

export default function Omrekentool() {
  const [id, setId] = useState<Id>("deur");
  const o = ONDERDELEN[id];
  const [prijs, setPrijs] = useState<Record<Id, string>>(
    Object.fromEntries(IDS.map((k) => [k, ONDERDELEN[k].prijs ? String(ONDERDELEN[k].prijs) : ""])) as Record<Id, string>
  );
  const [maten, setMaten] = useState<Record<string, string>>(
    Object.fromEntries(IDS.flatMap((k) => ONDERDELEN[k].maten.map((m) => [`${k}.${m.key}`, String(m.cm)])))
  );
  const [kanten, setKanten] = useState(1);

  const m = Object.fromEntries(o.maten.map((x) => [x.key, num(maten[`${id}.${x.key}`]) / 100]));
  const hoeveel = o.reken(m, o.kanten ? kanten : 1);
  const p = num(prijs[id]);
  const per = hoeveel > 0 ? p / hoeveel : 0;

  return (
    <div className="om">
      <div className="om-in">
        <p className="om-step">1. Kies wat je schildert</p>
        <div className="om-chips" role="group" aria-label="Onderdeel">
          {IDS.map((k) => (
            <button key={k} type="button" className={k === id ? "on" : ""} aria-pressed={k === id} onClick={() => setId(k)}>
              {ONDERDELEN[k].label}
            </button>
          ))}
        </div>

        <p className="om-step">2. Wat reken je er nu voor?</p>
        <label className="om-field">
          <span>Jouw prijs, excl. btw</span>
          <span className="om-input">
            <span>€</span>
            <input type="number" inputMode="decimal" min={0} placeholder="0" value={prijs[id]} onChange={(e) => setPrijs({ ...prijs, [id]: e.target.value })} />
          </span>
        </label>

        <p className="om-step">3. Klopt de maat?</p>
        {o.maten.map((x) => (
          <label className="om-field" key={x.key}>
            <span>{x.label}</span>
            <span className="om-input">
              <input type="number" inputMode="numeric" min={0} value={maten[`${id}.${x.key}`]} onChange={(e) => setMaten({ ...maten, [`${id}.${x.key}`]: e.target.value })} />
              <span>cm</span>
            </span>
          </label>
        ))}
        {o.kanten && (
          <div className="om-field">
            <span>Kanten</span>
            <span className="om-seg" role="group" aria-label="Aantal kanten">
              {[1, 2].map((k) => (
                <button key={k} type="button" className={k === kanten ? "on" : ""} aria-pressed={k === kanten} onClick={() => setKanten(k)}>
                  {k === 1 ? "1 kant" : "2 kanten"}
                </button>
              ))}
            </span>
          </div>
        )}
      </div>

      <div className="om-out" aria-live="polite">
        <p className="om-res-lbl">Jouw prijs per {o.eenheid}</p>
        {p > 0 ? <p className="om-res">{eur(per)}</p> : <p className="om-res om-res-leeg">Vul links je prijs in</p>}
        <div className="om-sum">
          <span>{o.label}</span>
          <span>{nl(hoeveel)} {o.eenheid}</span>
        </div>
        <div className="om-sum">
          <span>Jouw prijs</span>
          <span>{eur(p)}</span>
        </div>
        <div className="om-sum om-sum-tot">
          <span>{eur(p)} ÷ {nl(hoeveel)} {o.eenheid}</span>
          <span>{p > 0 ? `${eur(per)} per ${o.eenheid}` : "–"}</span>
        </div>
        <p className="om-hoe">{o.hoe}</p>
        <p className="om-fine">Bij de deur en het deurkozijn staat een voorbeeldprijs. Vul je eigen prijs in.</p>
      </div>
    </div>
  );
}
