import type { Metadata } from "next";
import { HomeShell, MenuButton, PlayHero, PlayCard, Chapter } from "@/components/home/Interactive";
import KozijnDemo from "@/components/home/KozijnDemo";
import { APP_STORE_URL, PLAY_STORE_URL, COMPANY, FAQS, SITE_URL } from "@/lib/site";
import "./home.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const benefits = [
  ["01", "Op locatie geregeld", "Vastleggen waar het werk ontstaat."],
  ["02", "Alles in één project", "Opname, uren, materiaal en offerte."],
  ["03", "Gemaakt voor schilders", "Vaktaal, geen overbodige instellingen."],
];
const pains = [
  ["01", "Notities onduidelijk.", "Briefjes raken kwijt en je eigen handschrift is half leesbaar."],
  ["02", "Alles berekenen.", "Meters, verfprijzen en uren reken je thuis alsnog uit."],
  ["03", "Offerte maken.", "Klantgegevens invoeren, teksten aanpassen, prijzen invullen en versturen."],
];
const chapters: [string, number][] = [["Binnenwerk", 0], ["Buitenwerk", 39], ["Offerte", 77], ["Uren", 89]];
const steps = [
  ["01", "Teken het.", "Schets de ruimte terwijl je erin staat. Wanden, plafond, kozijnen en deuren. Geen notitieblok meer.", "App-scherm: ruimte opnemen"],
  ["02", "Calcuu rekent.", "Maten en oppervlaktes staan direct klaar. Met jouw tarieven en jouw materiaalprijzen.", "App-scherm: kozijn met berekende oppervlaktes"],
  ["03", "Jij checkt.", "Kies de invulling, voeg steigers of afplakwerk toe. Pas aan waar nodig. Jij houdt de regie.", "App-scherm: invulling van een vak kiezen"],
  ["04", "Versturen.", "Alles staat in één overzicht. De offerte gaat als PDF direct naar je klant.", "App-scherm: offerteoverzicht"],
];
const features = [
  ["01", "Gewerkte uren bijhouden", "Houd je uren per project bij. Geen briefjes meer aan het eind van de week."],
  ["02", "Collega's en zzp'ers", "Iedereen in je team schrijft zijn eigen uren. Direct alles in één overzicht."],
  ["03", "Verf en materiaal", "Leg vast welke verf en materialen je hebt gebruikt, zo sla je alles overzichtelijk op."],
  ["04", "Altijd inzicht in de cijfers", "Je kan direct inzien of de materialen en de uren nog kloppen met de offerteprijs."],
  ["05", "Foto's en documentatie", "Maak foto's op locatie en bewaar ze direct bij het project."],
];
const included = ["Calculeren binnen- en buitenwerk", "Offertes maken en versturen", "Urenregistratie per project*", "Materiaal per project", "Foto’s en documentatie"];

const Check = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B29DE" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5 10 17 19 7" />
  </svg>
);

const ld = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Calcuu",
    description: "App voor schilders: calculaties, offertes, uren en materiaal per project, direct op locatie.",
    applicationCategory: "BusinessApplication",
    operatingSystem: "iOS, Android",
    inLanguage: "nl",
    url: SITE_URL,
    installUrl: [APP_STORE_URL, PLAY_STORE_URL],
    offers: [
      { "@type": "Offer", price: "35.00", priceCurrency: "EUR", description: "Per maand, excl. btw. 14 dagen gratis proberen." },
      { "@type": "Offer", price: "300.00", priceCurrency: "EUR", description: "Per jaar, excl. btw." },
    ],
    publisher: { "@type": "Organization", name: "Calcuu", url: SITE_URL },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

export default function Home() {
  return (
    <HomeShell>
      <main id="top">
        {/* Hero */}
        <section className="hero">
          <video className="media-bg" autoPlay muted loop playsInline preload="auto" poster="/img/achtergrond-1600.webp" aria-hidden="true">
            <source src="/video/achtergrond.mp4" type="video/mp4" />
          </video>
          <div className="shade" aria-hidden="true" />
          <header className="hero-head">
            <a href="#top" aria-label="Calcuu home">
              <img className="logo" src="/logo/calcuu-lockup-light.svg" alt="Calcuu" width={179} height={39} />
            </a>
            <nav className="hero-nav only-lg" aria-label="Hoofdnavigatie">
              <a href="#werking">Hoe het werkt</a>
              <a href="#reken">Reken zelf</a>
              <a href="#prijs">Prijs</a>
              <a href="#vragen">Vragen</a>
            </nav>
            <a href="#download" className="btn btn-sm only-lg">Download de app</a>
            <MenuButton />
          </header>
          <div className="hero-copy">
            <p className="hero-kicker">De app voor vakschilders</p>
            <h1>Maak op<br /><span className="acc-l">locatie</span><br />je werk af.</h1>
          </div>
          <img
            className="hero-painter"
            src="/img/schilder-app-1100.webp"
            srcSet="/img/schilder-app-600.webp 600w, /img/schilder-app-1100.webp 1100w"
            sizes="(max-width: 860px) 290px, 600px"
            width={1086}
            height={1448}
            alt="Schilder wijst naar de Calcuu-app op zijn telefoon"
            fetchPriority="high"
          />
          <div className="hero-text">
            <p>Je bent geen avonduren meer kwijt met het maken van calculaties en offertes. De app doet het allemaal.</p>
            <div className="hero-ctas">
              <a href="#download" className="btn">Probeer 14 dagen gratis <span aria-hidden="true">→</span></a>
              <PlayHero />
            </div>
            <p className="hero-note">Voor de zzp'ers en teams tot 20<sup style={{ fontSize: ".7em" }}>+</sup> medewerkers.</p>
          </div>
          <ul className="hero-bar">
            {benefits.map(([nr, t, d]) => (
              <li key={nr}><span className="nr">{nr}</span><p><strong>{t}</strong>{d}</p></li>
            ))}
          </ul>
        </section>

        {/* Herkenning */}
        <section className="wrap sec">
          <p className="lbl">21:30 of zaterdag — aan de keukentafel</p>
          <h2 className="big sec-h">Maak jij nog<br />offertes in<span className="only-lg"> je</span><br /><span className="only-sm">je </span><span className="acc">vrije tijd</span>?</h2>
          <div className="cols2" style={{ marginTop: 72, alignItems: "start" }}>
            <p className="pains-intro">Overdag hard gewerkt. En 's avonds moet je alles nog eens uitwerken. Herken je dit?</p>
            <ul className="pains">
              {pains.map(([nr, t, d]) => (
                <li key={nr}><span className="nr">{nr}</span><p><strong>{t}</strong> {d}</p></li>
              ))}
            </ul>
          </div>
        </section>

        {/* Video */}
        <section id="video" className="wrap video-sec">
          <p className="lbl" style={{ marginBottom: 28 }}>Zie Calcuu in actie</p>
          <div className="video-head">
            <h2 className="big video-h">Dat kan<br className="only-lg" /> <span className="acc">anders.</span></h2>
            <p className="lead">Zie in twee minuten hoe je met Calcuu op locatie van opname naar offerte gaat.</p>
          </div>
          <PlayCard>
            <picture>
              <source media="(max-width: 860px)" srcSet="/img/video-poster-9x16-720.webp" />
              <img src="/img/video-poster-16x9-1280.webp" alt="" loading="lazy" width={1280} height={720} />
            </picture>
            <span className="tint" />
            <span className="video-tag">Promotievideo · 2:12</span>
          </PlayCard>
          <div className="chapters">
            <span className="chapters-lbl">Bekijk direct:</span>
            {chapters.map(([l, s]) => <Chapter key={l} label={l} start={s} />)}
          </div>
        </section>

        {/* Klaar voordat je naar huis rijdt */}
        <section className="band-purple">
          <div className="wrap cols2">
            <div className="copy">
              <h2 className="big">Klaar<br />voordat je<br />naar huis<br />rijdt.</h2>
              <p>Calculatie, offerte en uren regel je op de plek zelf. Als je de deur achter je dichttrekt, is je administratie al gedaan.</p>
            </div>
            <img
              src="/img/schilder-bus-1600.webp"
              srcSet="/img/schilder-bus-800.webp 800w, /img/schilder-bus-1600.webp 1600w"
              sizes="(max-width: 860px) 100vw, 760px"
              width={1626}
              height={1031}
              loading="lazy"
              alt="Schilder stapt na het werk tevreden in zijn bus op de oprit van een klant"
            />
          </div>
        </section>

        {/* Hoe het werkt */}
        <section id="werking" className="steps-sec">
          <div className="wrap">
            <p className="lbl">Hoe het werkt</p>
            <h2 className="big sec-h">Van opname<br />naar offerte<br /><span className="acc">Op locatie.</span></h2>
          </div>
          <div className="wrap">
            {steps.map(([nr, t, d, alt], i) => (
              <div className="step" key={nr}>
                <div className="step-text">
                  <p className="step-nr" aria-hidden="true">{nr}</p>
                  <h3 className="big">{t}</h3>
                  <p>{d}</p>
                </div>
                <div className="step-shot">
                  <img src={`/img/app-stap-${i + 1}-610.webp`} width={610} height={1080} loading="lazy" alt={alt} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Functies */}
        <section id="functies" className="wrap feat-sec">
          <p className="lbl">Meer dan calculeren</p>
          <h2 className="big sec-h feat-h">Het hele<span className="only-sm"><br /></span> project<br /><span className="acc">op één plek.</span></h2>
          <div className="feat-grid">
            {features.map(([nr, t, d]) => (
              <div className="feat" key={nr}>
                <p className="lbl">{nr}</p>
                <h3 className="big">{t}</h3>
                <p>{d}</p>
              </div>
            ))}
            <a href="#download" className="feat feat-cta">
              <p className="lbl">Alles in één app</p>
              <h3 className="big">Probeer 14<br />dagen gratis <span aria-hidden="true">→</span></h3>
              <p>Geen creditcard nodig.</p>
            </a>
          </div>
        </section>

        {/* Pen en papier */}
        <section className="band-photo">
          <img className="media-bg" src="/img/download-achtergrond-1920.webp" srcSet="/img/download-achtergrond-960.webp 960w, /img/download-achtergrond-1920.webp 1920w" sizes="100vw" alt="" loading="lazy" style={{ objectPosition: "center 70%" }} />
          <div className="shade" aria-hidden="true" />
          <div className="wrap inner">
            <h2 className="big">Pen en papier<br /><span className="acc-l">kan weg.</span></h2>
            <p>Tekenen, calculeren, offreren, uren en klanten. Alles in één app op je telefoon.</p>
          </div>
        </section>

        {/* Reken */}
        <section id="reken" className="wrap sec">
          <div className="cols2 reken-head">
            <h2 className="big">Reken<br className="only-lg" /> het zelf<br className="only-lg" /> <span className="acc">uit.</span></h2>
            <p className="lead">Neem een kozijn op zoals je het in de app doet. Kies een set, pas de maten aan en tik op een vak. De prijs rekent direct mee.</p>
          </div>
          <KozijnDemo />
        </section>

        {/* Door en voor schilders */}
        <section className="maker">
          <div className="maker-grid">
            <div className="maker-photo">
              <img
                src="/img/schilder-gevel-1600.webp"
                srcSet="/img/schilder-gevel-800.webp 800w, /img/schilder-gevel-1600.webp 1600w"
                sizes="(max-width: 860px) 100vw, 55vw"
                alt="Schilder neemt met de Calcuu-app werk op voor een gevel"
                loading="lazy"
              />
            </div>
            <div className="maker-copy">
              <p className="lbl">Jarenlange ervaring in het vak</p>
              <h2 className="big">Door en <span className="acc-l">voor</span><br className="only-lg" /> schilders.</h2>
              <p>Calcuu komt voort uit een ergernis die elke schilder herkent: alles twee keer doen. Opmeten, berekenen en offreren. Eerst op locatie, dan 's avonds nog een keer. Nu doe je het in één keer: op locatie, zonder papier.</p>
            </div>
          </div>
        </section>

        {/* Prijs */}
        <section id="prijs" className="wrap sec">
          <div className="price-grid">
            <div>
              <p className="lbl">Prijs</p>
              <p className="price-num">€35</p>
              <h2 className="big price-h"><span>Per maand</span><br /><span className="acc allin">All-in</span></h2>
              <p className="price-sub">Excl. btw. Of €300 per jaar. Opzeggen wanneer je wilt.</p>
            </div>
            <div>
              <div className="price-card">
                <ul>{included.map((i) => <li key={i}><Check />{i}</li>)}</ul>
                <a href="#download" className="btn">Start 14 dagen gratis</a>
                <p className="nocc">Geen creditcard nodig.</p>
              </div>
              <p className="price-foot">* Urenregistratie is in het standaardabonnement voor jou en 2 collega’s. Elke extra medewerker kost € 5 per maand.</p>
            </div>
          </div>
        </section>

        {/* Vragen */}
        <section id="vragen" className="faq">
          <div className="wrap faq-grid">
            <div>
              <h2 className="big">Nog<br className="only-lg" /> vragen?</h2>
              <p className="intro">Staat je vraag er niet bij? <a href="/support" className="lnk">Vraag deze dan hier</a>.<br className="only-lg" /> We mailen je terug of bellen als je dat liever hebt.</p>
            </div>
            <div className="faq-list">
              {FAQS.map(([q, a], i) => (
                <details className="qa" key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Download + footer */}
        <section id="download" className="dl">
          <img className="media-bg" src="/img/download-achtergrond-1920.webp" srcSet="/img/download-achtergrond-960.webp 960w, /img/download-achtergrond-1920.webp 1920w" sizes="100vw" alt="" loading="lazy" />
          <div className="shade" aria-hidden="true" />
          <div className="wrap dl-inner">
            <img className="dl-icon" src="/img/app-icoon-208.png" width={104} height={104} alt="Calcuu app-icoon" loading="lazy" />
            <h2 className="big">Klaar op<br /><span className="acc-l">locatie.</span></h2>
            <div className="dl-btns">
              <a href={APP_STORE_URL} className="btn">Download in de App Store</a>
              <a href={PLAY_STORE_URL} className="btn">Download in Google Play</a>
            </div>
            <p className="dl-note">14 dagen gratis. Geen creditcard nodig.</p>
            <div className="qr only-lg">
              <img src="/img/qr-app.svg" width={112} height={112} alt="QR-code naar de download van Calcuu" loading="lazy" />
              <span><strong>Scan met je telefoon</strong><span>Je komt vanzelf in de App Store of Google Play.</span></span>
            </div>
          </div>
          <footer className="wrap dl-foot">
            <div className="row">
              <img src="/logo/calcuu-wordmark-light.svg" alt="Calcuu" width={110} height={24} style={{ width: 110, height: "auto" }} loading="lazy" />
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              <span><a href="/privacy">Privacy</a> · <a href="/voorwaarden">Voorwaarden</a> · <a href="/support">Support</a></span>
              <span>© {new Date().getFullYear()} {COMPANY.name}</span>
            </div>
            <p className="legal-line">{COMPANY.name} · {COMPANY.street}, {COMPANY.postalCode} {COMPANY.city} · KvK {COMPANY.kvk} · Btw {COMPANY.btw}</p>
          </footer>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </HomeShell>
  );
}
