"use client";

import { useState } from "react";
import "./kozijn.css";

// Standaardtarieven van een nieuw account, buitenwerk, 2 lagen
// (backend pricing.service.ts getDefaultPaintItemsData). Berekening volgt
// kozijn_berekening.dart in de app.
type Fill = "vast" | "draai" | "kiep" | "deur" | "deurruit" | "hout" | "rabat";
const OPT: Record<Fill, { label: string; soort: "raam" | "deur" | "hout"; t: number }> = {
  vast: { label: "Vast raam", soort: "raam", t: 17.0 },
  draai: { label: "Draairaam", soort: "raam", t: 17.5 },
  kiep: { label: "Draai-kiepraam", soort: "raam", t: 17.5 },
  deur: { label: "Deur vlak", soort: "deur", t: 40.0 },
  deurruit: { label: "Deur met één ruit", soort: "deur", t: 50.5 },
  hout: { label: "Vlak houtwerk", soort: "hout", t: 41.0 },
  rabat: { label: "Rabatdelen", soort: "hout", t: 55.0 },
};
const SETS: { naam: string; b: number; h: number; v: number; hz: number; vak: [number, number, number, number][]; fills: Fill[] }[] = [
  { naam: "1 draairaam", b: 100, h: 150, v: 0, hz: 0, vak: [[0, 0, 1, 1]], fills: ["draai"] },
  { naam: "Draairaam + vast", b: 200, h: 150, v: 1, hz: 0, vak: [[0, 0, 0.5, 1], [0.5, 0, 0.5, 1]], fills: ["draai", "vast"] },
  { naam: "Draai · vast · draai", b: 300, h: 150, v: 2, hz: 0, vak: [[0, 0, 1 / 3, 1], [1 / 3, 0, 1 / 3, 1], [2 / 3, 0, 1 / 3, 1]], fills: ["draai", "vast", "draai"] },
  { naam: "Deur met bovenlicht", b: 100, h: 240, v: 0, hz: 1, vak: [[0, 0, 1, 0.25], [0, 0.25, 1, 0.75]], fills: ["vast", "deur"] },
];
const DIKTE = [{ l: "≤ 10", cm: 5, t: 12.5 }, { l: "10–20", cm: 15, t: 15.3 }, { l: "20–30", cm: 25, t: 19.5 }, { l: "> 30", cm: 35, t: 65.0 }];

const nl = (n: number) => n.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const eur = (n: number) => "€ " + nl(n);
const clamp = (v: string, lo: number, hi: number) => {
  const n = parseFloat(String(v).replace(",", "."));
  return isNaN(n) ? lo : Math.min(hi, Math.max(lo, n));
};

const Sash = () => <span className="kd-sash" aria-hidden="true" />;
const Lines = ({ kiep }: { kiep?: boolean }) => (
  <svg className="kd-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <polyline points="0,0 100,50 0,100" />
    {kiep && <polyline points="0,0 50,100 100,0" />}
  </svg>
);

export default function KozijnDemo() {
  const [setIdx, setSetIdx] = useState(2);
  const [b, setB] = useState("300");
  const [h, setH] = useState("150");
  const [dk, setDk] = useState(1);
  const [fills, setFills] = useState<(Fill | null)[]>(["draai", "vast", "draai"]);
  const [sel, setSel] = useState(-1);
  const [step, setStep] = useState(1);

  const set = SETS[setIdx];
  const bv = clamp(b, 30, 600), hv = clamp(h, 30, 400);
  const bM = bv / 100, hM = hv / 100;
  const d = DIKTE[dk];
  const kozijnLen = 2 * (bM + hM) + set.v * hM + set.hz * bM;
  const kozijnIsM2 = dk === 3;
  const kozijnQty = kozijnIsM2 ? (kozijnLen * d.cm) / 100 : kozijnLen;
  const kozijnPrijs = kozijnQty * d.t;
  const kozijnLabel = nl(kozijnQty) + (kozijnIsM2 ? " m²" : " m¹");

  let raamM = 0, raamP = 0, deurM2 = 0, deurP = 0, houtM2 = 0, houtP = 0;
  const W = 270, H = 200;
  const sc = Math.min(W / bv, H / hv);
  const fw = Math.round(bv * sc), fh = Math.round(hv * sc);

  const vakken = set.vak.map(([x, y, w, hh], i) => {
    const key = fills[i];
    const o = key ? OPT[key] : null;
    const vb = bM * w, vh = hM * hh;
    let label = "";
    if (o?.soort === "raam") { const m = 2 * (vb + vh); raamM += m; raamP += m * o.t; label = nl(m) + " m¹"; }
    if (o?.soort === "deur") { const a = vb * vh; deurM2 += a; deurP += a * o.t; label = nl(a) + " m²"; }
    if (o?.soort === "hout") { const a = vb * vh; houtM2 += a; houtP += a * o.t; label = nl(a) + " m²"; }
    return { i, x, y, w, hh, key, o, label };
  });

  const total = kozijnPrijs + raamP + deurP + houtP;
  const rows = [
    { label: "Kozijn", qty: kozijnLabel, price: eur(kozijnPrijs) },
    { label: "Ramen", qty: raamM ? nl(raamM) + " m¹" : "—", price: raamM ? eur(raamP) : "—" },
    { label: "Deuren", qty: deurM2 ? nl(deurM2) + " m²" : "—", price: deurM2 ? eur(deurP) : "—" },
    { label: "Houtwerk", qty: houtM2 ? nl(houtM2) + " m²" : "—", price: houtM2 ? eur(houtP) : "—" },
  ];

  const nudge = (which: "b" | "h", delta: number) => {
    const [val, setter, lo, hi] = which === "b" ? [b, setB, 30, 600] as const : [h, setH, 30, 400] as const;
    setter(String(Math.min(hi, Math.max(lo, Math.round(clamp(val, lo, hi) + delta)))));
  };

  const bgFor = (key: Fill | null) =>
    !key ? "#ECEBF3" : key === "vast" ? "#F3F5FB" : key === "hout" ? "#EFE9DF"
      : key === "rabat" ? "repeating-linear-gradient(180deg,#EFE9DF 0,#EFE9DF 9px,#B9AE9C 9px,#B9AE9C 10px)" : "#fff";

  return (
    <div className="kd">
      <div className="kd-stage">
        <div className="kd-phone">
          <div className="kd-top">
            <span className="kd-title">Kozijn opnemen</span>
            <span className="kd-meta">Buiten · 2 lagen</span>
          </div>
          <div className="kd-tabs" role="tablist" aria-label="Stappen">
            {["1 Set", "2 Maten", "3 Vakken"].map((l, i) => (
              <button key={l} type="button" role="tab" aria-selected={step === i + 1} className={"kd-pill" + (step === i + 1 ? " on" : "")} onClick={() => { setStep(i + 1); setSel(-1); }}>{l}</button>
            ))}
          </div>

          <div className="kd-canvas">
            <div className="kd-frame" style={{ width: fw, height: fh }}>
              <span className="kd-tag kd-tag-top">kozijn {kozijnLabel}</span>
              {vakken.map((v) => (
                <button
                  key={v.i}
                  type="button"
                  className={"kd-vak" + (sel === v.i ? " on" : "")}
                  aria-label={`Vak ${v.i + 1}: ${v.o ? v.o.label : "leeg"}`}
                  onClick={() => { setSel(v.i); setStep(3); }}
                  style={{ left: Math.round(v.x * fw + 7), top: Math.round(v.y * fh + 7), width: Math.round(v.w * fw - 14), height: Math.round(v.hh * fh - 14), background: bgFor(v.key) }}
                >
                  {(v.key === "draai" || v.key === "kiep") && <><Sash /><Lines kiep={v.key === "kiep"} /></>}
                  {(v.key === "deur" || v.key === "deurruit") && <span className="kd-knob" aria-hidden="true" />}
                  {v.key === "deurruit" && <span className="kd-ruit" aria-hidden="true" />}
                  {!v.o && <span className="kd-plus" aria-hidden="true">+</span>}
                  {v.label && <span className="kd-tag">{v.label}</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="kd-panel">
            {step === 1 && (
              <>
                <p className="kd-h">Kies een set</p>
                <div className="kd-list">
                  {SETS.map((o, i) => (
                    <button key={o.naam} type="button" className={"kd-card" + (setIdx === i ? " on" : "")} aria-pressed={setIdx === i}
                      onClick={() => { setSetIdx(i); setB(String(o.b)); setH(String(o.h)); setFills(o.fills.slice()); setSel(-1); }}>
                      <span className="kd-name">{o.naam}</span><span className="kd-meta">{o.b} × {o.h}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <p className="kd-h">Maten</p>
                <div className="kd-list">
                  {([["b", "Breedte", b, setB, "smaller", "breder"], ["h", "Hoogte", h, setH, "lager", "hoger"]] as const).map(([k, label, val, setter, minW, plusW]) => (
                    <div key={k} className="kd-maat">
                      <label htmlFor={`kd-${k}`}>{label}</label>
                      <button type="button" onClick={() => nudge(k, -10)} aria-label={`${label} 10 cm ${minW}`}>−</button>
                      <span className="kd-input"><input id={`kd-${k}`} type="number" inputMode="numeric" value={val} onChange={(e) => setter(e.target.value)} /><span>cm</span></span>
                      <button type="button" onClick={() => nudge(k, 10)} aria-label={`${label} 10 cm ${plusW}`}>+</button>
                    </div>
                  ))}
                </div>
                <p className="kd-sub">Kozijndikte (cm)</p>
                <div className="kd-dikte">
                  {DIKTE.map((x, i) => (
                    <button key={x.l} type="button" className={"kd-pill" + (dk === i ? " on" : "")} aria-pressed={dk === i} onClick={() => setDk(i)}>{x.l}</button>
                  ))}
                </div>
              </>
            )}
            {step === 3 && (
              <>
                <p className="kd-h">Vul de vakken</p>
                <p className="kd-help">Tik op een vak om een onderdeel te kiezen of te vervangen. Je ziet het resultaat direct.</p>
              </>
            )}
            <button type="button" className="kd-next" onClick={() => { setStep(step === 3 ? 1 : step + 1); setSel(-1); }}>
              {step === 3 ? "Kies een andere set" : "Volgende"}
            </button>
          </div>

          {sel >= 0 && (
            <div className="kd-sheet-bg" onClick={(e) => { if (e.target === e.currentTarget) setSel(-1); }}>
              <div className="kd-sheet" role="dialog" aria-label="Kies een invulling">
                <div className="kd-grip" aria-hidden="true" />
                <div className="kd-sheet-head">
                  <span className="kd-h" style={{ margin: 0 }}>Kies een invulling</span>
                  <button type="button" onClick={() => setSel(-1)}>Sluiten</button>
                </div>
                <div className="kd-list kd-list-tight">
                  {(Object.keys(OPT) as Fill[]).map((k) => (
                    <button key={k} type="button" className={"kd-card kd-card-sm" + (fills[sel] === k ? " on" : "")}
                      onClick={() => { const f = fills.slice(); f[sel] = k; setFills(f); setSel(-1); }}>
                      <span className="kd-name">{OPT[k].label}</span>
                      <span className="kd-meta">€ {nl(OPT[k].t)}{OPT[k].soort === "raam" ? " / m¹" : " / m²"}</span>
                    </button>
                  ))}
                </div>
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
        <p className="kd-fine">Standaardtarieven voor buitenwerk, 2 lagen, excl. btw. In de app reken je met je eigen prijzen.</p>
        <a href="#download" className="btn">Maak er een offerte van</a>
      </div>
    </div>
  );
}
