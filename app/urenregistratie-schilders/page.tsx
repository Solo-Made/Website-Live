import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import { SITE_URL } from "@/lib/site";
import "../prijzen/prijzen.css";

const PATH = "/urenregistratie-schilders";
const TITLE = "Urenregistratie voor schilders, per project";
const DESCRIPTION =
  "Uren registreren per project, voor jezelf, collega's en zzp'ers. Met een kostenoverzicht per project. Jij en 2 collega's zitten in het abonnement van Calcuu.";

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
  ["01", "Uren op het project", "Met Uren registreren zet je je werkuren direct op het juiste project. Geen gedoe met briefjes die kwijtraken aan het eind van de week."],
  ["02", "Collega's en zzp'ers", "Nodig je team uit via Mijn team in de instellingen. Iedereen kan zijn eigen uren op jouw projecten invullen, ook ingehuurde zzp'ers."],
  ["03", "Uurlonen per medewerker", "Zet per medewerker wat een uur werk kost. Dan telt de app de arbeid mee in de kosten van het project."],
  ["04", "Kostenoverzicht", "Per project zie je de uren en materialen die gebruikt zijn in één overzicht. Ook te downloaden als PDF of Excel."],
];

const kosten: [string, string][] = [
  ["Abonnement, per maand", "€ 45"],
  ["Of per jaar", "€ 420 (€ 35 per maand)"],
  ["Jij en 2 collega's", "Inbegrepen"],
  ["Elke extra medewerker", "€ 5 p/m"],
];

const links: [string, string][] = [
  ["/offerte-schilderwerk", "Offerte schilderwerk maken"],
  ["/calculatie-app-schilder", "Calculatie-app voor schilders"],
];

const faqs: [string, string][] = [
  [
    "Wat kost urenregistratie in Calcuu?",
    "Urenregistratie zit in het abonnement van € 45 per maand, of € 35 per maand bij jaarbetaling (excl. btw), voor jou en 2 collega's. Elke extra medewerker die in een maand uren boekt kost € 5 per maand.",
  ],
  [
    "Kunnen zzp'ers die ik inhuur ook uren schrijven?",
    "Ja. Ze gebruiken de app en schrijven hun uren op jouw projecten. Ze tellen mee als medewerker, net als een collega.",
  ],
  [
    "Hoe voeg ik een collega toe?",
    "Ga naar Instellingen > Mijn team. Daar nodig je iemand uit met zijn e-mailadres.",
  ],
  [
    "Zie ik of een project nog binnen de offerte blijft?",
    "Ja. Keur je de offerte goed, dan wordt het bedrag het budget van het project. In het kostenoverzicht staan de uren en materialen ernaast, met het restant of hoeveel je boven budget zit.",
  ],
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function Urenregistratie() {
  return (
    <SubPage>
      <section className="wrap pr-hero">
        <p className="lbl">Functies · uren</p>
        <h1 className="big pr-h1 pr-h1-s">Urenregistratie<br /><span className="acc">voor schilders</span></h1>
        <p className="lead pr-intro">
          Houd je uren bij per project, voor jezelf en je collega's. Op het werk of thuis: je vergeet nooit meer je uren.
        </p>
      </section>

      <section className="wrap pr-sec" aria-labelledby="stappen-h">
        <p className="lbl">Zo werkt het</p>
        <h2 id="stappen-h" className="big pr-h2">Elk uur op<br />het project</h2>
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

      <section className="wrap pr-sec pr-cols" aria-labelledby="kost-h">
        <div>
          <p className="lbl">Wat het kost</p>
          <h2 id="kost-h" className="big pr-h2">Standaard<br />inbegrepen</h2>
          <p className="pr-text">
            Urenregistratie zit standaard in het abonnement, voor jezelf en 2 collega's. Voor elke extra medewerker betaal je € 5 in de maand.
          </p>
          <ul className="pr-points">
            <li>14 dagen gratis proberen.</li>
            <li>Geen creditcard nodig.</li>
            <li>Maandabonnement: opzeggen wanneer je wilt.</li>
          </ul>
        </div>
        <div>
          <table className="pr-table">
            <thead>
              <tr><th scope="col">Calcuu</th><th scope="col">Excl. btw</th></tr>
            </thead>
            <tbody>
              {kosten.map(([o, p]) => (
                <tr key={o}><td>{o}</td><td>{p}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="pr-fine">Een extra medewerker telt mee in de maand waarin hij uren boekt.</p>
        </div>
      </section>

      <section className="pr-app" aria-labelledby="app-h">
        <div className="wrap pr-app-grid">
          <div className="pr-app-copy">
            <p className="lbl">In de app</p>
            <h2 id="app-h" className="big pr-h2">Meer<br />overzicht.</h2>
            <p>
              Uren, materialen en de offerte staan in één project. Zo zie je tijdens het werk of je nog binnen de prijs blijft.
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
              src="/img/schilder-app-600.webp"
              width={600}
              height={800}
              loading="lazy"
              alt="Schilder wijst naar de Calcuu-app op zijn telefoon"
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
