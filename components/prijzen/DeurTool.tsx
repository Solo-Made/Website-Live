"use client";

import { useState } from "react";
import { nl, eur } from "@/lib/kozijn-tarieven";
import { DEUR, DEUR_TYPES, FINE_STANDAARD, type DeurType } from "@/lib/tarieven";

// Deur schilderen: m² = breedte × hoogte × kanten × aantal, keer het tarief
// per m² voor het gekozen type, binnen of buiten, 1 of 2 lagen.
// Tarieven: lib/tarieven.ts (standaardtarieven nieuw account).

const num = (v: string) => {
  const n = parseFloat(String(v).replace(",", "."));
  return isNaN(n) || n < 0 ? 0 : n;
};

export default function DeurTool() {
  const [plek, setPlek] = useState<"binnen" | "buiten">("binnen");
  const [type, setType] = useState<DeurType>("vlak");
  const [b, setB] = useState("83");
  const [h, setH] = useState("211");
  const [kanten, setKanten] = useState(2);
  const [aantal, setAantal] = useState("1");
  const [lagen, setLagen] = useState<1 | 2>(2);

  const t = DEUR[plek][type];
  const tarief = lagen === 1 ? t.l1 : t.l2;
  const n = Math.max(0, Math.round(num(aantal)));
  const m2Deur = (num(b) / 100) * (num(h) / 100) * kanten;
  const m2 = m2Deur * n;
  const totaal = m2 * tarief;

  return (
    <div className="om">
      <div className="om-in">
        <p className="om-step">1. Binnen of buiten</p>
        <div className="om-seg om-seg-w" role="group" aria-label="Binnen of buiten">
          {(["binnen", "buiten"] as const).map((p) => (
            <button key={p} type="button" className={p === plek ? "on" : ""} aria-pressed={p === plek} onClick={() => setPlek(p)}>
              {p === "binnen" ? "Binnendeur" : "Buitendeur"}
            </button>
          ))}
        </div>

        <p className="om-step">2. Type deur</p>
        <div className="om-chips" role="group" aria-label="Type deur">
          {DEUR_TYPES.map((k) => (
            <button key={k} type="button" className={k === type ? "on" : ""} aria-pressed={k === type} onClick={() => setType(k)}>
              {DEUR[plek][k].label}
            </button>
          ))}
        </div>

        <p className="om-step">3. Maat en aantal</p>
        <label className="om-field">
          <span>Breedte</span>
          <span className="om-input">
            <input type="number" inputMode="numeric" min={0} value={b} onChange={(e) => setB(e.target.value)} />
            <span>cm</span>
          </span>
        </label>
        <label className="om-field">
          <span>Hoogte</span>
          <span className="om-input">
            <input type="number" inputMode="numeric" min={0} value={h} onChange={(e) => setH(e.target.value)} />
            <span>cm</span>
          </span>
        </label>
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
        <label className="om-field">
          <span>Aantal deuren</span>
          <span className="om-input">
            <input type="number" inputMode="numeric" min={1} value={aantal} onChange={(e) => setAantal(e.target.value)} />
            <span>st.</span>
          </span>
        </label>
        <div className="om-field">
          <span>Lagen</span>
          <span className="om-seg" role="group" aria-label="Aantal lagen">
            {([1, 2] as const).map((k) => (
              <button key={k} type="button" className={k === lagen ? "on" : ""} aria-pressed={k === lagen} onClick={() => setLagen(k)}>
                {k === 1 ? "1 laag" : "2 lagen"}
              </button>
            ))}
          </span>
        </div>
      </div>

      <div className="om-out" aria-live="polite">
        <p className="om-res-lbl">{n === 1 ? "Prijs voor 1 deur" : `Prijs voor ${n} deuren`}</p>
        <p className="om-res">{eur(totaal)}</p>
        <div className="om-sum">
          <span>Oppervlak</span>
          <span>{nl(m2)} m²</span>
        </div>
        <div className="om-sum">
          <span>{t.label}, {lagen === 1 ? "1 laag" : "2 lagen"}</span>
          <span>{eur(tarief)} per m²</span>
        </div>
        <div className="om-sum om-sum-tot">
          <span>Per deur</span>
          <span>{eur(m2Deur * tarief)}</span>
        </div>
        <p className="om-hoe">Breedte × hoogte × kanten × aantal, keer het tarief per m².</p>
        <p className="om-fine">{FINE_STANDAARD}</p>
      </div>
    </div>
  );
}
