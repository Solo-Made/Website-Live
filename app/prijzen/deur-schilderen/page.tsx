import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import DeurTool from "@/components/prijzen/DeurTool";
import { eur } from "@/lib/kozijn-tarieven";
import { DEUR, DEUR_TYPES, DEURKOZIJN_BINNEN } from "@/lib/tarieven";
import { SITE_URL } from "@/lib/site";
import "../prijzen.css";

const PATH = "/prijzen/deur-schilderen";
const TITLE = "Deur schilderen: kosten per m² berekenen";
const DESCRIPTION =
  "Bereken wat een deur schilderen kost: binnen of buiten, per type deur, 1 of 2 kanten. Met de standaardtarieven uit de Calcuu-app, excl. btw.";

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

const factors: [string, string, string][] = [
  ["01", "Oppervlak", "Een deur reken je per m²: breedte × hoogte. Een standaard binnendeur van 83 × 211 cm is 1,75 m² per kant."],
  ["02", "Aantal kanten", "Schilder je beide kanten, dan verdubbelt het oppervlak. Let erop dat je maat en je prijs over hetzelfde aantal kanten gaan."],
  ["03", "Type deur", "Een deur met ruiten of panelen is meer werk dan een vlakke deur. Elk type heeft een eigen tarief per m²."],
  ["04", "Binnen of buiten", "Binnendeuren en buitendeuren hebben elk hun eigen tarieven. Het deurkozijn reken je apart, per strekkende meter."],
];

const faqs: [string, string][] = [
  [
    "Wat kost een binnendeur schilderen?",
    `Met de standaardtarieven in Calcuu kost een vlakke binnendeur van 83 × 211 cm, 2 kanten en 2 lagen, ${eur(0.83 * 2.11 * 2 * DEUR.binnen.vlak.l2)} excl. btw. Het deurkozijn komt daar los bij. In de app reken je met je eigen prijzen.`,
  ],
  [
    "Reken je een deur per m² of per stuk?",
    "In Calcuu per m², zodat een brede of hoge deur vanzelf meer kost. Reken je liever per stuk? Op de pagina over je prijs per m² reken je een stukprijs om.",
  ],
  [
    "Zijn dit marktprijzen?",
    "Nee. Het zijn de standaardprijzen als je de app voor het eerst gebruikt, excl. btw. Je past ze in de app aan naar je eigen prijzen.",
  ],
  [
    "Hoe reken ik het deurkozijn mee?",
    `Per strekkende meter: twee stijlen en de bovendorpel. Een binnendeurkozijn is ongeveer 5 m¹. Het standaardtarief binnen is ${eur(DEURKOZIJN_BINNEN.l2)} per m¹ voor 2 lagen.`,
  ],
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function DeurSchilderen() {
  return (
    <SubPage>
      <section className="wrap pr-hero">
        <p className="lbl">Prijzen · binnen en buiten</p>
        <h1 className="big pr-h1 pr-h1-s">Deur schilderen:<br /><span className="acc">kosten per m²</span></h1>
        <p className="lead pr-intro">
          Wat kost het schilderen van een deur? Kies het type, vul de maat in en zie direct de prijs. Gerekend zoals in de Calcuu-app. De prijzen zijn een voorbeeld: in de app pas je de prijs per m² en per m¹ altijd aan naar je eigen prijzen.
        </p>
      </section>

      <section className="wrap pr-tool" aria-labelledby="reken-h">
        <h2 id="reken-h" className="sr-only">Rekentool deur schilderen</h2>
        <DeurTool />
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
          <h2 id="tarief-h" className="big pr-h2">Standaard<br />prijzen</h2>
          <p className="pr-text">
            Dit zijn de standaardprijzen als je de app voor het eerst gebruikt. Je past ze altijd aan naar je eigen prijzen.
          </p>
          <ul className="pr-points">
            <li>Een prijs voor 1 laag en voor 2 lagen.</li>
            <li>Binnen en buiten elk een eigen tarief.</li>
            <li>Alle tarieven pas je zelf aan.</li>
          </ul>
          <p className="pr-link"><a href="/prijzen/schilderwerk-per-m2">Reken je zelf per stuk? Zet je stukprijs hier om naar m² of m¹ →</a></p>
        </div>
        <div>
          <table className="pr-table pr-table-lagen">
            <thead>
              <tr><th scope="col">Binnendeur, per m²</th><th scope="col">1 laag</th><th scope="col">2 lagen</th></tr>
            </thead>
            <tbody>
              {DEUR_TYPES.map((k) => (
                <tr key={k}><td>{DEUR.binnen[k].label}</td><td>{eur(DEUR.binnen[k].l1)}</td><td>{eur(DEUR.binnen[k].l2)}</td></tr>
              ))}
            </tbody>
            <thead>
              <tr><th scope="col">Buitendeur, per m²</th><th scope="col">1 laag</th><th scope="col">2 lagen</th></tr>
            </thead>
            <tbody>
              {DEUR_TYPES.map((k) => (
                <tr key={k}><td>{DEUR.buiten[k].label}</td><td>{eur(DEUR.buiten[k].l1)}</td><td>{eur(DEUR.buiten[k].l2)}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="pr-fine">Excl. btw. Het deurkozijn binnen staat op {eur(DEURKOZIJN_BINNEN.l1)} (1 laag) en {eur(DEURKOZIJN_BINNEN.l2)} (2 lagen) per m¹.</p>
        </div>
      </section>

      <section className="pr-app" aria-labelledby="app-h">
        <div className="wrap pr-app-grid">
          <div className="pr-app-copy">
            <p className="lbl">In de app</p>
            <h2 id="app-h" className="big pr-h2">Op locatie<br />uitgerekend.</h2>
            <p>
              In Calcuu teken je de ruimte terwijl je erin staat en zet je de deuren op de muur. De app rekent de m² uit met jouw tarieven en zet het in de offerte. Minder rekenwerk 's avonds.
            </p>
            <a href="/app" className="btn">Probeer 14 dagen gratis <span aria-hidden="true">→</span></a>
            <p className="pr-note">Geen creditcard nodig.</p>
            <p className="pr-link pr-link-licht"><a href="/prijzen">Alle prijzen voor schilderwerk →</a></p>
          </div>
          <div className="pr-app-shot">
            <img
              src="/img/app-stap-1-610.webp"
              width={610}
              height={1080}
              loading="lazy"
              alt="App-scherm: ruimte opnemen, met de keuze Deur geselecteerd om een deur op de muur te zetten"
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
