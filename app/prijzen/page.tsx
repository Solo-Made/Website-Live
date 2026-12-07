import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import { eur } from "@/lib/kozijn-tarieven";
import { DEUR, KOZIJN_BUITEN, LIJST, PLAFOND, PLINTEN, WANDEN } from "@/lib/tarieven";
import { SITE_URL } from "@/lib/site";
import "./prijzen.css";

const PATH = "/prijzen";
const TITLE = "Prijzen schilderwerk: per m² en per meter";
const DESCRIPTION =
  "Overzicht van prijzen voor schilderwerk: kozijnen, deuren, boeidelen en je prijs per m². Rekentools met de standaardtarieven uit de Calcuu-app.";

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

const paginas: [string, string, string, string][] = [
  ["/prijzen/kozijn-schilderen", "Per m¹", "Kozijn schilderen", "Teken het kozijn na, kies per vak een raam of rabatdelen, met roeden. Zie direct de prijs."],
  ["/prijzen/deur-schilderen", "Per m²", "Deur schilderen", "Binnen of buiten, per type deur, 1 of 2 kanten. Met het deurkozijn per meter."],
  ["/prijzen/boeidelen-schilderen", "Per m¹", "Boeidelen schilderen", "Boeideel of gootlijst: lengte en hoogte invullen en je ziet de prijs per strekkende meter."],
  ["/prijzen/schilderwerk-per-m2", "Omrekenen", "Je prijs per m² en per meter", "Weet je wat je per deur of kozijn vraagt? Reken het om naar een prijs per m² of per meter."],
];

// [onderdeel, eenheid, 1 laag, 2 lagen] — zie lib/tarieven.ts voor de bron.
const rijen: [string, string, number, number][] = [
  [WANDEN.label, "m²", WANDEN.l1, WANDEN.l2],
  [PLAFOND.label, "m²", PLAFOND.l1, PLAFOND.l2],
  [PLINTEN.label, "m¹", PLINTEN.l1, PLINTEN.l2],
  ["Binnendeur, vlak", "m²", DEUR.binnen.vlak.l1, DEUR.binnen.vlak.l2],
  [KOZIJN_BUITEN.label, "m¹", KOZIJN_BUITEN.l1, KOZIJN_BUITEN.l2],
  [LIJST.boeideel.label, "m²", LIJST.boeideel.l1, LIJST.boeideel.l2],
];

const faqs: [string, string][] = [
  [
    "Zijn dit marktprijzen?",
    "Nee. Het zijn de standaardtarieven waarmee een nieuw Calcuu-account start, excl. btw. Elke schilder zet in de app zijn eigen prijzen.",
  ],
  [
    "Wanneer reken ik per m² en wanneer per meter?",
    "Vlakken zoals wanden, plafonds en deuren reken je per m². Lange, smalle delen zoals kozijnen, plinten en roeden per strekkende meter (m¹). Boeidelen rekent Calcuu per m², zodat de hoogte meetelt.",
  ],
  [
    "Waarom een prijs voor 1 laag en voor 2 lagen?",
    "Niet elk werk krijgt evenveel lagen. In Calcuu zet je voor elk onderdeel een prijs voor 1 laag en voor 2 lagen, zodat je rekent met het aantal lagen dat het werk nodig heeft.",
  ],
  [
    "Hoe zet ik mijn eigen prijzen in de app?",
    "Ga in de app naar Instellingen > Prijzen en uren. Onder Prijzen pas je je tarieven aan, onder Uurlonen je uurprijs. Nieuwe calculaties rekenen daarna met jouw bedragen.",
  ],
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function Prijzen() {
  return (
    <SubPage>
      <section className="wrap pr-hero">
        <p className="lbl">Prijzen</p>
        <h1 className="big pr-h1 pr-h1-s">Prijzen<br /><span className="acc">schilderwerk</span></h1>
        <p className="lead pr-intro">
          Wat kost een kozijn, een deur of een boeideel? Reken het uit met de tarieven uit de Calcuu-app. Per m² of per meter, excl. btw.
        </p>
      </section>

      <section className="wrap" aria-labelledby="tools-h">
        <h2 id="tools-h" className="sr-only">Rekentools</h2>
        <ul className="pr-hub">
          {paginas.map(([href, eh, t, d]) => (
            <li key={href}>
              <a href={href}>
                <span className="eh">{eh}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <span className="meer">Naar de rekentool →</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pr-sec pr-cols" aria-labelledby="tarief-h">
        <div>
          <p className="lbl">Standaardtarieven</p>
          <h2 id="tarief-h" className="big pr-h2">Waar een<br />account mee start</h2>
          <p className="pr-text">
            Een greep uit de tarieven waarmee een nieuw account in Calcuu start. Geen marktprijs: in de app zet je je eigen prijzen.
          </p>
          <ul className="pr-points">
            <li>Een prijs voor 1 laag en voor 2 lagen.</li>
            <li>Binnenwerk en buitenwerk apart.</li>
            <li>Alle tarieven pas je zelf aan.</li>
          </ul>
        </div>
        <div>
          <table className="pr-table pr-table-lagen">
            <thead>
              <tr><th scope="col">Onderdeel</th><th scope="col">1 laag</th><th scope="col">2 lagen</th></tr>
            </thead>
            <tbody>
              {rijen.map(([o, e, l1, l2]) => (
                <tr key={o}><td>{o} <span className="eh">per {e}</span></td><td>{eur(l1)}</td><td>{eur(l2)}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="pr-fine">Excl. btw. Wanden, plafond, plinten en deur: binnenwerk. Kozijn en boeideel: buitenwerk.</p>
        </div>
      </section>

      <section className="pr-app" aria-labelledby="app-h">
        <div className="wrap pr-app-grid">
          <div className="pr-app-copy">
            <p className="lbl">In de app</p>
            <h2 id="app-h" className="big pr-h2">Eén keer<br />instellen.</h2>
            <p>
              Zet je eigen prijzen in Calcuu. Daarna rekent elke opname op locatie daarmee: de meters, de m² en de prijs staan klaar voor de offerte.
            </p>
            <a href="/app" className="btn">Probeer 14 dagen gratis <span aria-hidden="true">→</span></a>
            <p className="pr-note">Geen creditcard nodig.</p>
            <p className="pr-link pr-link-licht"><a href="/calculatie-app-schilder">Zo werkt de calculatie-app →</a></p>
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
