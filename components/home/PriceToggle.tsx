"use client";

import { useState } from "react";

const MAAND = 45;
const JAAR_PER_MAAND = 35;
const JAAR = JAAR_PER_MAAND * 12;
const BESPARING = (MAAND - JAAR_PER_MAAND) * 12;
const PROCENT = Math.round(((MAAND - JAAR_PER_MAAND) / MAAND) * 100);

export default function PriceToggle() {
  const [jaar, setJaar] = useState(true);

  return (
    <div>
      <p className="lbl">Prijs</p>

      <div className="pt-switch" role="radiogroup" aria-label="Betaalperiode">
        <button type="button" role="radio" aria-checked={!jaar} className={!jaar ? "on" : ""} onClick={() => setJaar(false)}>
          Per maand
        </button>
        <button type="button" role="radio" aria-checked={jaar} className={jaar ? "on" : ""} onClick={() => setJaar(true)}>
          Per jaar <span className="pt-badge">&minus;{PROCENT}%</span>
        </button>
      </div>

      <div className="pt-row">
        {jaar && (
          <s className="pt-old" aria-label={`Was € ${MAAND}`}>€{MAAND}</s>
        )}
        <p className="price-num">€{jaar ? JAAR_PER_MAAND : MAAND}</p>
      </div>

      <h2 className="big price-h"><span>Per maand</span><br /><span className="acc allin">All-in</span></h2>

      {jaar ? (
        <p className="price-sub">
          <strong className="pt-save">Bespaar € {BESPARING} per jaar.</strong><br />
          Bij jaarbetaling, € {JAAR} per jaar. Excl. btw.
        </p>
      ) : (
        <p className="price-sub">
          Excl. btw. Maandelijks opzegbaar.<br />
          <button type="button" className="pt-hint" onClick={() => setJaar(true)}>
            Betaal per jaar en bespaar € {BESPARING}.
          </button>
        </p>
      )}
    </div>
  );
}
