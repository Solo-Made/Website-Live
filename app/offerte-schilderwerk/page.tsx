import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import { SITE_URL } from "@/lib/site";
import "../prijzen/prijzen.css";

const PATH = "/offerte-schilderwerk";
const TITLE = "Offerte schilderwerk maken, op locatie";
const DESCRIPTION =
  "Maak je offerte voor schilderwerk direct op locatie: opnemen, rekenen met je eigen prijzen en versturen per e-mail of WhatsApp. Zo werkt het in Calcuu.";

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
  ["01", "Neem het werk op", "Binnenwerk per ruimte, buitenwerk per gevel. Je tekent wat je ziet en de app rekent de meters en m² uit met jouw prijzen."],
  ["02", "Kies het werk", "De offerte opent bij Werk. Je kiest welke opnames erin komen. Wat je nog niet wilt aanbieden, laat je weg."],
  ["03", "Extra kosten, prijs en btw", "Zet erbij wat nog meekomt, zoals steigers. Controleer de prijs en kies de btw: 9%, 21% of verlegd."],
  ["04", "Versturen", "De offerte gaat als PDF naar je klant, per e-mail of via WhatsApp. Met je logo en bedrijfsgegevens erop."],
];

const links: [string, string][] = [
  ["/calculatie-app-schilder", "Calculatie-app voor schilders"],
  ["/urenregistratie-schilders", "Urenregistratie voor schilders"],
  ["/prijzen", "Prijzen schilderwerk"],
];

const faqs: [string, string][] = [
  [
    "Hoe krijgt de klant de offerte?",
    "Als PDF, per e-mail of via WhatsApp, rechtstreeks vanuit de app.",
  ],
  [
    "Kan ik mijn logo en eigen teksten op de offerte zetten?",
    "Ja. Ga naar Instellingen > Offerte-opmaak > Huisstijl en teksten. Je bedrijfsgegevens pas je aan onder Instellingen > Mijn bedrijf.",
  ],
  [
    "Met welke prijzen rekent de offerte?",
    "Met jouw prijzen en uurlonen uit Instellingen > Prijzen en uren. Elke regel kun je controleren en aanpassen voordat de offerte weggaat.",
  ],
  [
    "Wat gebeurt er als de klant akkoord is?",
    "Je keurt de offerte goed in de app. Het bedrag wordt dan het budget van het project. In het kostenoverzicht zie je de uren en materialen ernaast, met wat er nog over is of hoeveel je boven budget zit.",
  ],
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function OfferteSchilderwerk() {
  return (
    <SubPage>
      <section className="wrap pr-hero">
        <p className="lbl">Functies · offerte</p>
        <h1 className="big pr-h1 pr-h1-s">Offerte schilderwerk<br /><span className="acc">op locatie</span></h1>
        <p className="lead pr-intro">
          Je staat bij de klant en hebt alles gezien. Met de Calcuu-app maak je de offerte daar af en verstuur je hem meteen. Minder avondwerk.
        </p>
      </section>

      <section className="wrap pr-sec" aria-labelledby="stappen-h">
        <p className="lbl">Zo werkt het</p>
        <h2 id="stappen-h" className="big pr-h2">Van opname<br />tot PDF</h2>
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

      <section className="pr-app" aria-labelledby="app-h">
        <div className="wrap pr-app-grid">
          <div className="pr-app-copy">
            <p className="lbl">In de app</p>
            <h2 id="app-h" className="big pr-h2">In vier<br />stappen.</h2>
            <p>
              De offerte maak je in vier stappen: Werk, Extra kosten, Prijs en btw, Versturen. Alles staat in één project, samen met de uren en materialen.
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
              src="/img/app-stap-4-610.webp"
              width={610}
              height={1080}
              loading="lazy"
              alt="App-scherm: stap 1 van 4 van de offerte, Werk, met buitenwerk per gevel en binnenwerk per verdieping"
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
