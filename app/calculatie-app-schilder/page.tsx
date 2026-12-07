import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import { SITE_URL } from "@/lib/site";
import "../prijzen/prijzen.css";

const PATH = "/calculatie-app-schilder";
const TITLE = "Calculatie-app voor schilders: rekenen op locatie";
const DESCRIPTION =
  "Neem binnen- en buitenwerk op locatie op en laat Calcuu rekenen met je eigen prijzen en uurlonen. Van opname naar offerte, in één app voor schilders.";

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
  ["01", "Binnenwerk", "Teken de ruimte terwijl je erin staat. Met Totaal binnen neem je plafond, muren, ramen en deuren in één keer op."],
  ["02", "Buitenwerk", "Per gevel: kozijnen met ramen en roeden, deuren, boeidelen en gootlijsten. De meters en m² staan direct klaar."],
  ["03", "Jouw prijzen", "Onder Prijzen en uren zet je je tarieven per onderdeel, voor 1 laag en voor 2 lagen, en je uurlonen."],
  ["04", "Naar de offerte", "Wat je hebt opgenomen gaat zo de offerte in. Elke regel kun je controleren en aanpassen voordat hij weggaat."],
];

const tools: [string, string][] = [
  ["/prijzen/kozijn-schilderen", "Kozijn schilderen: prijs per meter"],
  ["/prijzen/deur-schilderen", "Deur schilderen: kosten per m²"],
  ["/prijzen/boeidelen-schilderen", "Boeidelen schilderen: prijs per meter"],
  ["/prijzen/schilderwerk-per-m2", "Je prijs per m² en per meter"],
];

const links: [string, string][] = [
  ["/offerte-schilderwerk", "Offerte schilderwerk maken"],
  ["/urenregistratie-schilders", "Urenregistratie voor schilders"],
];

const faqs: [string, string][] = [
  [
    "Met welke prijzen rekent Calcuu?",
    "Een nieuw account start met standaardtarieven. Die vervang je door je eigen prijzen onder Instellingen > Prijzen en uren. Nieuwe calculaties rekenen daarna met jouw bedragen.",
  ],
  [
    "Hoe nauwkeurig rekent Calcuu?",
    "Calcuu rekent met jouw maten en jouw tarieven. Elke regel kun je controleren en aanpassen voordat de offerte weggaat.",
  ],
  [
    "Werkt het voor binnen- en buitenwerk?",
    "Ja. Binnenwerk neem je per ruimte op, buitenwerk per gevel. Beide komen in hetzelfde project en dezelfde offerte.",
  ],
  [
    "Werkt het op iPhone en Android?",
    "Ja. Calcuu staat in de App Store en in Google Play.",
  ],
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function CalculatieApp() {
  return (
    <SubPage>
      <section className="wrap pr-hero">
        <p className="lbl">Functies · calculatie</p>
        <h1 className="big pr-h1 pr-h1-s">Calculatie-app<br /><span className="acc">voor schilders</span></h1>
        <p className="lead pr-intro">
          Het digitale gereedschap van de schilder. Je neemt het werk op locatie op en Calcuu rekent met jouw prijzen. Minder rekenwerk aan de keukentafel.
        </p>
      </section>

      <section className="wrap pr-sec" aria-labelledby="stappen-h">
        <p className="lbl">Zo werkt het</p>
        <h2 id="stappen-h" className="big pr-h2">Opnemen,<br />rekenen, klaar</h2>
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

      <section className="wrap pr-sec pr-cols" aria-labelledby="reken-h">
        <div>
          <p className="lbl">Reken het zelf na</p>
          <h2 id="reken-h" className="big pr-h2">Zo rekent<br />de app</h2>
          <p className="pr-text">
            Op deze pagina's reken je met dezelfde regels en de standaardtarieven waarmee een nieuw account start. Geen marktprijs: in de app zet je je eigen prijzen.
          </p>
        </div>
        <div>
          <ul className="pr-links">
            {tools.map(([href, t]) => (
              <li key={href}><a href={href}>{t} →</a></li>
            ))}
          </ul>
          <p className="pr-fine"><a className="lnk" href="/prijzen">Alle prijzen voor schilderwerk</a></p>
        </div>
      </section>

      <section className="pr-app" aria-labelledby="app-h">
        <div className="wrap pr-app-grid">
          <div className="pr-app-copy">
            <p className="lbl">In de app</p>
            <h2 id="app-h" className="big pr-h2">Op locatie<br />uitgerekend.</h2>
            <p>
              Opname, uren, materialen en offerte in één project. Met Calcuu eindigt je werk op locatie.
            </p>
            <a href="/app" className="btn">Probeer 14 dagen gratis <span aria-hidden="true">→</span></a>
            <p className="pr-note">Geen creditcard nodig.</p>
            <ul className="pr-links">
              {links.map(([href, t]) => (
                <li key={href}><a href={href}>{t} →</a></li>
              ))}
            </ul>
          </div>
          <div className="pr-app-shot">
            <img
              src="/img/app-stap-1-610.webp"
              width={610}
              height={1080}
              loading="lazy"
              alt="App-scherm: ruimte opnemen, plattegrond van de begane grond met wanden, deur en ramen"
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
