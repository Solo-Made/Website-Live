"use client";

import { useState } from "react";
import "./kozijn.css";

// Standaardtarieven van een nieuw account, buitenwerk, 2 lagen
// (backend pricing.service.ts getDefaultPaintItemsData). Berekening volgt
// kozijn_berekening.dart: kozijn = omtrek + stijlen (m¹, dikte 10–20 cm),
// raam = omtrek van het vak (m¹), roeden = horizontaal × breedte +
// verticaal × hoogte (m¹), rabatdelen = oppervlak (m²).
type Raam = "vast" | "draai" | "kiep";
type Vak = { soort: "raam"; raam: Raam; rh: number; rv: number } | { soort: "rabat" } | null;

const RAAM: Record<Raam, { label: string; t: number }> = {
  vast: { label: "Vast raam", t: 17.0 },
  draai: { label: "Draairaam", t: 17.5 },
  kiep: { label: "Draai-kiepraam", t: 17.5 },
};
const T_KOZIJN = 15.3;
const T_ROEDE = 14.6;
const T_RABAT = 55.0;
const MAX_ROEDEN = 4;

const nl = (n: number) => n.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const eur = (n: number) => "€ " + nl(n);
const clamp = (v: string, lo: number, hi: number) => {
  const n = parseFloat(String(v).replace(",", "."));
  return isNaN(n) ? lo : Math.min(hi, Math.max(lo, n));
};

function Roeden({ rh, rv }: { rh: number; rv: number }) {
  return (
    <span className="kd-roeden" aria-hidden="true">
      {Array.from({ length: rh }, (_, i) => <i key={"h" + i} className="h" style={{ top: `${((i + 1) * 100) / (rh + 1)}%` }} />)}
      {Array.from({ length: rv }, (_, i) => <i key={"v" + i} className="v" style={{ left: `${((i + 1) * 100) / (rv + 1)}%` }} />)}
    </span>
  );
}

function Stepper({ label, value, onChange, min, max }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number }) {
  return (
    <div className="kd-step">
      <span>{label}</span>
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`${label}: één minder`}>−</button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`${label}: één meer`}>+</button>
    </div>
  );
}

export default function KozijnDemo() {
  const [n, setN] = useState(3);
  const [b, setB] = useState("300");
  const [h, setH] = useState("150");
  const [vakken, setVakken] = useState<Vak[]>([null, null, null]);
  const [sel, setSel] = useState(-1);

  const bv = clamp(b, 30, 600), hv = clamp(h, 30, 400);
  const bM = bv / 100, hM = hv / 100;
  const vakB = bM / n;

  const kozijnM = 2 * (bM + hM) + (n - 1) * hM;
  let raamM = 0, raamP = 0, roedeM = 0, rabatM2 = 0;
  const labels = vakken.map((v) => {
    if (!v) return "";
    if (v.soort === "rabat") { const a = vakB * hM; rabatM2 += a; return nl(a) + " m²"; }
    const m = 2 * (vakB + hM);
    raamM += m; raamP += m * RAAM[v.raam].t;
    roedeM += v.rh * vakB + v.rv * hM;
    return nl(m) + " m¹";
  });
  const kozijnP = kozijnM * T_KOZIJN, roedeP = roedeM * T_ROEDE, rabatP = rabatM2 * T_RABAT;
  const total = kozijnP + raamP + roedeP + rabatP;
  const rows = [
    { label: "Kozijn", qty: nl(kozijnM) + " m¹", price: eur(kozijnP) },
    { label: "Ramen", qty: raamM ? nl(raamM) + " m¹" : "—", price: raamM ? eur(raamP) : "—" },
    { label: "Roeden", qty: roedeM ? nl(roedeM) + " m¹" : "—", price: roedeM ? eur(roedeP) : "—" },
    { label: "Rabatdelen", qty: rabatM2 ? nl(rabatM2) + " m²" : "—", price: rabatM2 ? eur(rabatP) : "—" },
  ];

  const kiesAantal = (k: number) => {
    setN(k);
    setB(String(k * 100));
    setVakken(Array.from({ length: k }, (_, i) => vakken[i] ?? null));
    setSel(-1);
  };
  const zet = (v: Vak) => setVakken(vakken.map((x, i) => (i === sel ? v : x)));
  const huidig = sel >= 0 ? vakken[sel] : null;

  const nudge = (which: "b" | "h", d: number) => {
    const [val, setter, lo, hi] = which === "b" ? [b, setB, 30, 600] as const : [h, setH, 30, 400] as const;
    setter(String(Math.min(hi, Math.max(lo, Math.round(clamp(val, lo, hi) + d)))));
  };

  const W = 270, H = 190;
  const sc = Math.min(W / bv, H / hv);
  const fw = Math.round(bv * sc), fh = Math.round(hv * sc);
  const leeg = vakken.every((v) => !v);

  return (
    <div className="kd">
      <div className="kd-stage">
        <div className="kd-phone">
          <div className="kd-top">
            <span className="kd-title">Kozijn opnemen</span>
            <span className="kd-meta">Buiten · 2 lagen</span>
          </div>
          <div className="kd-tabs" role="group" aria-label="Aantal vakken">
            {[1, 2, 3].map((k) => (
              <button key={k} type="button" aria-pressed={n === k} className={"kd-pill" + (n === k ? " on" : "")} onClick={() => kiesAantal(k)}>
                {k} {k === 1 ? "vak" : "vakken"}
              </button>
            ))}
          </div>

          <div className="kd-canvas">
            <div className="kd-frame" style={{ width: fw, height: fh }}>
              <span className="kd-tag kd-tag-top">kozijn {nl(kozijnM)} m¹</span>
              {vakken.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  className={"kd-vak" + (sel === i ? " on" : "") + (v?.soort === "rabat" ? " rabat" : "") + (v?.soort === "raam" ? " raam" : "")}
                  aria-label={`Vak ${i + 1}: ${!v ? "leeg, tik om te vullen" : v.soort === "rabat" ? "rabatdelen" : RAAM[v.raam].label}`}
                  onClick={() => setSel(i)}
                  style={{ left: Math.round((i * fw) / n + 6), top: 6, width: Math.round(fw / n - 12), height: fh - 12 }}
                >
                  {v?.soort === "raam" && (
                    <span className="kd-sash">
                      {v.raam !== "vast" && (
                        <svg className="kd-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                          <polyline points="0,0 100,50 0,100" />
                          {v.raam === "kiep" && <polyline points="0,0 50,100 100,0" />}
                        </svg>
                      )}
                      <Roeden rh={v.rh} rv={v.rv} />
                    </span>
                  )}
                  {!v && <span className="kd-plus" aria-hidden="true">+</span>}
                  {labels[i] && <span className="kd-tag">{labels[i]}</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="kd-panel">
            <p className="kd-help">{leeg ? "Tik op een vak om het te vullen." : "Tik op een vak om het aan te passen."}</p>
            <div className="kd-list">
              {([["b", "Breedte", b, setB], ["h", "Hoogte", h, setH]] as const).map(([k, label, val, setter]) => (
                <div key={k} className="kd-maat">
                  <label htmlFor={`kd-${k}`}>{label}</label>
                  <button type="button" onClick={() => nudge(k, -10)} aria-label={`${label} 10 cm minder`}>−</button>
                  <span className="kd-input"><input id={`kd-${k}`} type="number" inputMode="numeric" value={val} onChange={(e) => setter(e.target.value)} /><span>cm</span></span>
                  <button type="button" onClick={() => nudge(k, 10)} aria-label={`${label} 10 cm meer`}>+</button>
                </div>
              ))}
            </div>
          </div>

          {sel >= 0 && (
            <div className="kd-sheet-bg" onClick={(e) => { if (e.target === e.currentTarget) setSel(-1); }}>
              <div className="kd-sheet" role="dialog" aria-label={`Vak ${sel + 1} vullen`}>
                <div className="kd-grip" aria-hidden="true" />
                <div className="kd-sheet-head">
                  <span className="kd-h">Vak {sel + 1}</span>
                  <button type="button" onClick={() => setSel(-1)}>Klaar</button>
                </div>
                <div className="kd-seg" role="group" aria-label="Invulling">
                  <button type="button" aria-pressed={huidig?.soort === "raam"} onClick={() => huidig?.soort !== "raam" && zet({ soort: "raam", raam: "draai", rh: 0, rv: 0 })}>Raam</button>
                  <button type="button" aria-pressed={huidig?.soort === "rabat"} onClick={() => zet({ soort: "rabat" })}>Rabatdelen</button>
                </div>
                {huidig?.soort === "raam" && (
                  <>
                    <p className="kd-sub">Soort raam</p>
                    <div className="kd-list kd-list-tight">
                      {(Object.keys(RAAM) as Raam[]).map((k) => (
                        <button key={k} type="button" aria-pressed={huidig.raam === k} className={"kd-card kd-card-sm" + (huidig.raam === k ? " on" : "")} onClick={() => zet({ ...huidig, raam: k })}>
                          <span className="kd-name">{RAAM[k].label}</span>
                          <span className="kd-meta">€ {nl(RAAM[k].t)} / m¹</span>
                        </button>
                      ))}
                    </div>
                    <p className="kd-sub">Roeden <span className="kd-meta">€ {nl(T_ROEDE)} / m¹</span></p>
                    <Stepper label="Horizontaal" value={huidig.rh} min={0} max={MAX_ROEDEN} onChange={(x) => zet({ ...huidig, rh: x })} />
                    <Stepper label="Verticaal" value={huidig.rv} min={0} max={MAX_ROEDEN} onChange={(x) => zet({ ...huidig, rv: x })} />
                  </>
                )}
                {huidig?.soort === "rabat" && <p className="kd-help" style={{ marginTop: 14 }}>Rabatdelen rekenen per m², € {nl(T_RABAT)} / m².</p>}
                {!huidig && <p className="kd-help" style={{ marginTop: 14 }}>Kies wat er in dit vak komt.</p>}
                {huidig && (
                  <button type="button" className="kd-clear" onClick={() => { zet(null); }}>Vak leegmaken</button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="kd-result" aria-live="polite">
        <div>
          <p className="kd-res-lbl">Prijs voor dit kozijn</p>
          <p className="kd-total">{eur(total)}</p>
        </div>
        <div className="kd-rows">
          {rows.map((r) => (
            <div key={r.label} className="kd-row"><span>{r.label}</span><span className="q">{r.qty}</span><span className="p">{r.price}</span></div>
          ))}
        </div>
        <p className="kd-fine">Standaardtarieven voor buitenwerk, 2 lagen, kozijndikte 10–20 cm, excl. btw. In de app reken je met je eigen prijzen.</p>
        <a href="#download" className="btn">Maak er een offerte van</a>
      </div>
    </div>
  );
}
