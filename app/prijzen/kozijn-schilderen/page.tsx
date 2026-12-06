import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import KozijnDemo from "@/components/home/KozijnDemo";
import { RAAM, T_KOZIJN, T_ROEDE, T_RABAT, nl, eur } from "@/lib/kozijn-tarieven";
import { SITE_URL } from "@/lib/site";
import "../prijzen.css";

const PATH = "/prijzen/kozijn-schilderen";
const TITLE = "Kozijn schilderen: prijs per meter berekenen";
const DESCRIPTION =
  "Bereken wat kozijnen schilderen kost: per meter omtrek, per type raam, met roeden en rabatdelen. Met de standaardtarieven uit de Calcuu-app, excl. btw.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "Calcuu",
    url: `${SITE_URL}${PATH}`,
    title: `${TITLE} | Calcuu`,
    description: DESCRIPTION,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calcuu – Klaar op locatie." }],
  },
};

const FINE =
  "Standaardtarieven in Calcuu voor een nieuw account, buitenwerk, 2 lagen, kozijndikte 10–20 cm, excl. btw. In de app reken je met je eigen prijzen.";

// Rekenvoorbeeld: hetzelfde kozijn als op de app-schermafbeelding.
// 270 × 150 cm, 3 vakken: draairaam, rabatdelen, draairaam.
const vb = (() => {
  const b = 2.7, h = 1.5, n = 3, vakB = b / n;
  const kozijnM = 2 * (b + h) + (n - 1) * h;
  const raamM = 2 * 2 * (vakB + h);
  const rabatM2 = vakB * h;
  const rows = [
    { label: "Kozijn", qty: `${nl(kozijnM)} m¹ × ${eur(T_KOZIJN)}`, p: kozijnM * T_KOZIJN },
    { label: "2 draairamen", qty: `${nl(raamM)} m¹ × ${eur(RAAM.draai.t)}`, p: raamM * RAAM.draai.t },
    { label: "Rabatdelen", qty: `${nl(rabatM2)} m² × ${eur(T_RABAT)}`, p: rabatM2 * T_RABAT },
  ];
  return { rows, total: rows.reduce((s, r) => s + r.p, 0) };
})();

const factors: [string, string, string][] = [
  ["01", "Omtrek van het kozijn", `Het kozijn reken je per strekkende meter (m¹): de omtrek plus de tussenstijlen. Een kozijn van 300 × 150 cm met 3 vakken is 12,00 m¹.`],
  ["02", "Type raam", `Elk raam rekent per meter omtrek van het vak. Een draairaam of draai-kiepraam heeft meer werk dan een vast raam en een eigen tarief.`],
  ["03", "Roeden", `Roeden tel je per m¹. Een horizontale roede is zo lang als het vak breed is, een verticale zo lang als het vak hoog is.`],
  ["04", "Kozijnbreedte", `Hoe breder het kozijnhout, hoe meer je schildert. Calcuu kiest het tarief op de breedte. De rekentool rekent met 10–20 cm.`],
  ["05", "Rabatdelen en vlakke delen", `Een vak met rabatdelen is een vlak, geen lijn. Dat reken je per m²: breedte × hoogte van het vak.`],
];

const tarieven: [string, string, string][] = [
  ["Kozijn, tot 10 cm", "m¹", eur(12.5)],
  ["Kozijn, 10–20 cm", "m¹", eur(T_KOZIJN)],
  ["Kozijn, 20–30 cm", "m¹", eur(19.5)],
  ["Kozijn, 30 cm en meer", "m²", eur(65)],
  [RAAM.vast.label, "m¹", eur(RAAM.vast.t)],
  [RAAM.draai.label, "m¹", eur(RAAM.draai.t)],
  [RAAM.kiep.label, "m¹", eur(RAAM.kiep.t)],
  ["Roeden", "m¹", eur(T_ROEDE)],
  ["Rabatdelen", "m²", eur(T_RABAT)],
];

const faqs: [string, string][] = [
  [
    "Reken je een kozijn per meter of per m²?",
    "In Calcuu reken je het kozijn en de ramen per strekkende meter (m¹), over de omtrek. Vlakke delen in een vak, zoals rabatdelen, reken je per m².",
  ],
  [
    "Zijn dit marktprijzen?",
    "Nee. Het zijn de standaardtarieven waarmee een nieuw Calcuu-account start: buitenwerk, 2 lagen, excl. btw. Je past ze in de app aan naar je eigen prijzen.",
  ],
  [
    "Hoe tel ik roeden mee in de prijs?",
    `Per strekkende meter. Een horizontale roede telt de breedte van het vak, een verticale de hoogte. In de rekentool kost dat ${eur(T_ROEDE)} per m¹, bovenop het raam.`,
  ],
  [
    "Kan ik met mijn eigen tarieven rekenen?",
    "Ja. Ga in de app naar Instellingen > Prijzen en uren. Nieuwe calculaties rekenen daarna met jouw bedragen.",
  ],
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function KozijnSchilderen() {
  return (
    <SubPage>
      <section className="wrap pr-hero">
        <p className="lbl">Prijzen · buitenwerk</p>
        <h1 className="big pr-h1">Kozijn schilderen:<br /><span className="acc">prijs per meter</span></h1>
        <p className="lead pr-intro">
          Wat kost het schilderen van een kozijn? Teken het hieronder na, kies per vak een raam of rabatdelen en zie direct de prijs. Gerekend zoals in de Calcuu-app.
        </p>
      </section>

      <section className="wrap pr-tool" aria-labelledby="reken-h">
        <h2 id="reken-h" className="sr-only">Rekentool kozijn schilderen</h2>
        <KozijnDemo ctaHref="/app" ctaLabel="Probeer 14 dagen gratis" fine={FINE} />
      </section>

      <section className="wrap pr-sec" aria-labelledby="bepaalt-h">
        <p className="lbl">Zo kom je aan de prijs</p>
        <h2 id="bepaalt-h" className="big pr-h2">Wat de prijs<br />bepaalt</h2>
        <ol className="pr-factors">
          {factors.map(([nr, t, d]) => (
            <li key={nr}>
              <span className="nr" aria-hidden="true">{nr}</span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap pr-sec pr-cols" aria-labelledby="tarief-h">
        <div>
          <p className="lbl">Voorbeeldtarieven</p>
          <h2 id="tarief-h" className="big pr-h2">Tarieven<br />in de tool</h2>
          <p className="pr-text">
            Dit zijn de tarieven waarmee een nieuw account in Calcuu start. Geen marktprijs en geen gemiddelde: elke schilder stelt in de app zijn eigen prijzen in.
          </p>
          <table className="pr-table">
            <thead>
              <tr><th scope="col">Onderdeel</th><th scope="col">Per</th><th scope="col">Tarief</th></tr>
            </thead>
            <tbody>
              {tarieven.map(([o, e, t]) => (
                <tr key={o}><td>{o}</td><td>{e}</td><td>{t}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="pr-fine">Buitenwerk, 2 lagen, excl. btw.</p>
        </div>
        <div>
          <p className="lbl">Rekenvoorbeeld</p>
          <h2 className="big pr-h2">270 × 150 cm,<br />3 vakken</h2>
          <p className="pr-text">Twee draairamen met rabatdelen ertussen. Hetzelfde kozijn als in de app hieronder.</p>
          <div className="pr-calc">
            {vb.rows.map((r) => (
              <div className="pr-calc-row" key={r.label}>
                <span>{r.label}</span>
                <span className="q">{r.qty}</span>
                <span className="p">{eur(r.p)}</span>
              </div>
            ))}
            <div className="pr-calc-row pr-calc-total">
              <span>Totaal</span>
              <span className="q" />
              <span className="p">{eur(vb.total)}</span>
            </div>
          </div>
          <p className="pr-fine">Kozijn: 2 × (2,70 + 1,50) + 2 tussenstijlen × 1,50 = 11,40 m¹.</p>
        </div>
      </section>

      <section className="pr-app" aria-labelledby="app-h">
        <div className="wrap pr-app-grid">
          <div className="pr-app-copy">
            <p className="lbl">In de app</p>
            <h2 id="app-h" className="big pr-h2">Op locatie<br />uitgerekend.</h2>
            <p>
              In Calcuu teken je het kozijn terwijl je ervoor staat. De app rekent de meters uit met jouw tarieven en zet het onderdeel in de offerte. Minder rekenwerk 's avonds.
            </p>
            <a href="/app" className="btn">Probeer 14 dagen gratis <span aria-hidden="true">→</span></a>
            <p className="pr-note">Geen creditcard nodig.</p>
          </div>
          <div className="pr-app-shot">
            <img
              src="/img/app-stap-2-610.webp"
              width={610}
              height={1080}
              loading="lazy"
              alt="App-scherm: kozijn van drie vakken met berekende meters, 11,40 m¹ kozijn, twee ramen van 4,80 m¹ en 1,35 m² rabatdelen"
            />
          </div>
        </div>
      </section>

      <section className="wrap pr-sec pr-faq" aria-labelledby="faq-h">
        <h2 id="faq-h" className="big pr-h2">Veelgestelde<br />vragen</h2>
        <div className="pr-faq-list">
          {faqs.map(([q, a]) => (
            <details className="qa" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </SubPage>
  );
}
