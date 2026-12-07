import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import BoeideelTool from "@/components/prijzen/BoeideelTool";
import { eur } from "@/lib/kozijn-tarieven";
import { LIJST, LIJST_TYPES } from "@/lib/tarieven";
import { SITE_URL } from "@/lib/site";
import "../prijzen.css";

const PATH = "/prijzen/boeidelen-schilderen";
const TITLE = "Boeidelen schilderen: prijs per meter berekenen";
const DESCRIPTION =
  "Bereken wat boeidelen en gootlijsten schilderen kost, per strekkende meter. Met de standaardtarieven uit de Calcuu-app, 1 of 2 lagen, excl. btw.";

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

const b = LIJST.boeideel;
const perM1Boeideel = (b.hoogteCm / 100) * b.l2;

const factors: [string, string, string][] = [
  ["01", "Lengte", "Meet de lengte langs de dakrand. Heb je meerdere gelijke lijsten, zoals voor- en achtergevel, dan tel je ze als aantal."],
  ["02", "Hoogte, of hoogte + diepte", "Bij een boeideel meet je de hoogte. Bij een gootlijst met overstek tel je hoogte en diepte op: die schilder je allebei."],
  ["03", "Soort lijst", "Een gootlijst met klossen of een geprofileerde gootlijst is meer werk dan een vlak boeideel. Elk heeft een eigen tarief per m²."],
  ["04", "Van m² naar meter", "Calcuu rekent per m². Deel het totaal door de lengte en je hebt de prijs per strekkende meter, voor precies deze hoogte."],
];

const faqs: [string, string][] = [
  [
    "Wat kost boeidelen schilderen per meter?",
    `Met de standaardtarieven in Calcuu kost een boeideel van ${b.hoogteCm} cm hoog, 2 lagen, ${eur(perM1Boeideel)} per strekkende meter, excl. btw. Is het boeideel hoger, dan stijgt de prijs per meter mee.`,
  ],
  [
    "Waarom rekent Calcuu boeidelen per m²?",
    "Omdat boeidelen en gootlijsten niet overal even hoog zijn. Per m² telt de hoogte mee, zodat een brede gootlijst vanzelf meer kost dan een smal boeideel van dezelfde lengte.",
  ],
  [
    "Wat is het verschil tussen een boeideel en een gootlijst?",
    "Een boeideel is een rechte afwerkplank langs de dakrand, zonder overstek. Een gootlijst heeft een overstek, met of zonder klossen eronder. Bij een gootlijst meet je hoogte + diepte.",
  ],
  [
    "Zijn dit marktprijzen?",
    "Nee. Het zijn de standaardtarieven waarmee een nieuw Calcuu-account start, excl. btw. Je past ze in de app aan naar je eigen prijzen.",
  ],
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function BoeidelenSchilderen() {
  return (
    <SubPage>
      <section className="wrap pr-hero">
        <p className="lbl">Prijzen · buitenwerk</p>
        <h1 className="big pr-h1 pr-h1-s">Boeidelen schilderen:<br /><span className="acc">prijs per meter</span></h1>
        <p className="lead pr-intro">
          Wat kost het schilderen van boeidelen of een gootlijst? Kies de soort, vul lengte en hoogte in en zie de prijs per meter. Gerekend zoals in de Calcuu-app.
        </p>
      </section>

      <section className="wrap pr-tool" aria-labelledby="reken-h">
        <h2 id="reken-h" className="sr-only">Rekentool boeidelen schilderen</h2>
        <BoeideelTool />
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
            Hiermee start een nieuw account in Calcuu. Geen marktprijs: in de app zet je je eigen prijzen.
          </p>
          <ul className="pr-points">
            <li>Een prijs voor 1 laag en voor 2 lagen.</li>
            <li>Per m², zodat de hoogte meetelt.</li>
            <li>Alle tarieven pas je zelf aan.</li>
          </ul>
          <p className="pr-link"><a href="/prijzen/kozijn-schilderen">Kozijn schilderen: prijs per meter →</a></p>
        </div>
        <div>
          <table className="pr-table pr-table-lagen">
            <thead>
              <tr><th scope="col">Per m²</th><th scope="col">1 laag</th><th scope="col">2 lagen</th></tr>
            </thead>
            <tbody>
              {LIJST_TYPES.map((k) => (
                <tr key={k}><td>{LIJST[k].label}</td><td>{eur(LIJST[k].l1)}</td><td>{eur(LIJST[k].l2)}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="pr-fine">Buitenwerk, excl. btw.</p>
        </div>
      </section>

      <section className="pr-app" aria-labelledby="app-h">
        <div className="wrap pr-app-grid">
          <div className="pr-app-copy">
            <p className="lbl">In de app</p>
            <h2 id="app-h" className="big pr-h2">Op locatie<br />uitgerekend.</h2>
            <p>
              In Calcuu neem je het buitenwerk per gevel op. Kies de soort lijst, vul de maat en het aantal in, en de app rekent met jouw tarieven. Alles komt in één offerte.
            </p>
            <a href="/app" className="btn">Probeer 14 dagen gratis <span aria-hidden="true">→</span></a>
            <p className="pr-note">Geen creditcard nodig.</p>
            <p className="pr-link pr-link-licht"><a href="/prijzen">Alle prijzen voor schilderwerk →</a></p>
          </div>
          <div className="pr-app-shot">
            <img
              src="/img/app-stap-4-610.webp"
              width={610}
              height={1080}
              loading="lazy"
              alt="App-scherm: offerte in stappen, met buitenwerk per gevel en binnenwerk per verdieping"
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
