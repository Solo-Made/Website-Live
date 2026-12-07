import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import Omrekentool from "@/components/prijzen/Omrekentool";
import { SITE_URL } from "@/lib/site";
import "../prijzen.css";

const PATH = "/prijzen/schilderwerk-per-m2";
const TITLE = "Schilderwerk: je prijs per m² en per meter berekenen";
const DESCRIPTION =
  "Weet je wat je voor een deur of kozijn vraagt, maar niet wat dat per m² of per meter is? Reken je stukprijs om, met uitleg en voorbeelden.";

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

const stappen: [string, string, string][] = [
  ["01", "Neem wat je nu vraagt", "Pak een onderdeel dat je vaak doet en waar je de prijs van kent. Bijvoorbeeld een binnendeur of een deurkozijn, excl. btw."],
  ["02", "Meet hoeveel je schildert", "Vlakken reken je in m²: breedte × hoogte. Kozijnen, plinten en boeidelen reken je in strekkende meters (m¹): de lengte die je schildert."],
  ["03", "Deel de prijs door de maat", "Je prijs gedeeld door de m² of m¹ is je prijs per eenheid. Daarmee reken je elke deur, elk kozijn en elk plafond uit, ook als de maat afwijkt."],
];

const voorbeelden: [string, string, string, string][] = [
  ["Binnendeur, 1 kant", "83 × 211 cm = 1,75 m²", "€ 150", "€ 85,65 per m²"],
  ["Binnendeur, 2 kanten", "2 × 1,75 m² = 3,50 m²", "€ 150", "€ 42,83 per m²"],
  ["Deurkozijn", "2 × 2,15 + 0,88 m = 5,18 m¹", "€ 100", "€ 19,31 per m¹"],
];

const faqs: [string, string][] = [
  [
    "Wanneer reken ik per m² en wanneer per meter?",
    "Vlakken zoals deuren, muren, plafonds en rabatdelen reken je per m². Lange, smalle delen zoals kozijnen, plinten, roeden en boeidelen reken je per strekkende meter (m¹).",
  ],
  [
    "Hoeveel m² is een binnendeur?",
    "Een standaard binnendeur van 83 × 211 cm is ongeveer 1,75 m² per kant. Schilder je beide kanten, dan is het 3,5 m². Let erop dat je prijs en je maat over hetzelfde aantal kanten gaan.",
  ],
  [
    "Hoeveel strekkende meter is een deurkozijn?",
    "Een binnendeurkozijn is ongeveer 5 m¹: twee stijlen van ruim 2 meter en een bovendorpel. Meet de stijlen en de dorpel op en tel ze op.",
  ],
  [
    "Is mijn prijs voor 1 of 2 lagen?",
    "Een stukprijs is meestal voor het hele werk, vaak 2 lagen. In Calcuu zet je een prijs voor 1 laag en voor 2 lagen. Zet de prijs die je hier uitrekent bij het aantal lagen waarvoor je hem vroeg.",
  ],
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function SchilderwerkPerM2() {
  return (
    <SubPage>
      <section className="wrap pr-hero">
        <p className="lbl">Prijzen · omrekenen</p>
        <h1 className="big pr-h1">Je prijs per m²<br /><span className="acc">en per meter</span></h1>
        <p className="lead pr-intro">
          Je weet wat je voor een deur of kozijn vraagt, maar niet wat dat per m² of per meter is? Vul je prijs in en zie het meteen.
        </p>
      </section>

      <section className="wrap pr-tool" aria-labelledby="om-h">
        <h2 id="om-h" className="sr-only">Omrekentool prijs per m² en m¹</h2>
        <Omrekentool />
      </section>

      <section className="wrap pr-sec" aria-labelledby="stappen-h">
        <p className="lbl">Zo reken je het om</p>
        <h2 id="stappen-h" className="big pr-h2">In drie<br />stappen</h2>
        <ol className="pr-factors">
          {stappen.map(([nr, t, d]) => (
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

      <section className="wrap pr-sec pr-cols" aria-labelledby="vb-h">
        <div>
          <p className="lbl">Voorbeelden</p>
          <h2 id="vb-h" className="big pr-h2">Deur en<br />kozijn</h2>
          <p className="pr-text">
            Een deur van € 150 en een kozijn van € 100. Let op de kanten: dezelfde deur is per m² de helft als je beide kanten schildert.
          </p>
        </div>
        <div>
          <table className="pr-table">
            <thead>
              <tr><th scope="col">Onderdeel</th><th scope="col">Maat</th><th scope="col">Per eenheid</th></tr>
            </thead>
            <tbody>
              {voorbeelden.map(([o, maat, prijs, per]) => (
                <tr key={o}><td>{o} <span className="eh">{prijs}</span></td><td>{maat}</td><td>{per}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="pr-fine">Voorbeeldprijzen, excl. btw.</p>
        </div>
      </section>

      <section className="pr-app" aria-labelledby="app-h">
        <div className="wrap pr-app-grid">
          <div className="pr-app-copy">
            <p className="lbl">In de app</p>
            <h2 id="app-h" className="big pr-h2">Eén keer<br />instellen.</h2>
            <p>
              Zet je prijs per m² en per meter in Calcuu, voor 1 laag en voor 2 lagen. Daarna rekent elke opname op locatie met jouw prijzen, ook als de maat afwijkt.
            </p>
            <a href="/app" className="btn">Probeer 14 dagen gratis <span aria-hidden="true">→</span></a>
            <p className="pr-note">Geen creditcard nodig.</p>
            <p className="pr-link pr-link-licht"><a href="/prijzen/kozijn-schilderen">Kozijn schilderen: prijs per meter berekenen →</a></p>
            <p className="pr-link pr-link-licht"><a href="/prijzen">Alle prijzen voor schilderwerk →</a></p>
          </div>
          <div className="pr-app-shot">
            <img
              src="/img/app-stap-2-610.webp"
              width={610}
              height={1080}
              loading="lazy"
              alt="App-scherm: kozijn van drie vakken met berekende meters"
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
