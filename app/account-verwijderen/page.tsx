import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";

export const metadata: Metadata = {
  title: "Account verwijderen",
  description: "Zo verwijder je je Calcuu-account: in de app via Instellingen, of per e-mail als je niet meer kunt inloggen. Lees wat er met je gegevens gebeurt.",
  alternates: { canonical: "/account-verwijderen" },
};

const stappen = [
  ["Open Instellingen", "Open Instellingen in het menu van de app."],
  ["Kies Account & abonnement", "Je vindt het onder Mijn account en app."],
  ["Tik op Account verwijderen", "Bevestig je keuze. Je account wordt binnen 30 dagen verwijderd."],
];
const MAIL = "mailto:support@calcuu.com?subject=Account%20verwijderen";

export default function AccountVerwijderen() {
  return (
    <SubPage>
      <section className="wrap page-hero" style={{ paddingBottom: 120 }}>
        <p className="lbl">Account</p>
        <h1 className="big" style={{ fontSize: "clamp(48px, 7vw, 96px)" }}>Account<br />verwijderen</h1>
        <p className="lead" style={{ marginTop: 28, maxWidth: 620 }}>Je kunt je Calcuu-account op elk moment verwijderen. Dat kan in de app, of per e-mail als je niet meer kunt inloggen.</p>
        <div className="av-grid">
          <div>
            <h2 className="big av-h">In de app</h2>
            <ol className="av-steps">
              {stappen.map(([t, d], i) => (
                <li key={t}>
                  <span className="nr">0{i + 1}</span>
                  <span><strong>{t}</strong><span>{d}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="big av-h">Per e-mail</h2>
            <p style={{ margin: "24px 0 0", fontSize: 17, lineHeight: 1.6, color: "var(--sub)" }}>
              Stuur een e-mail naar <a className="lnk" href={MAIL}>support@calcuu.com</a> met als onderwerp &quot;Account verwijderen&quot;. Stuur hem vanaf het e-mailadres van je account.
            </p>
            <a href={MAIL} className="btn" style={{ marginTop: 28, minHeight: 56, width: "auto" }}>Mail ons</a>
          </div>
        </div>
        <div className="av-box">
          <h2 className="big" style={{ fontSize: 32 }}>Wat er gebeurt</h2>
          <ul>
            <li>We verwijderen je account, projecten, offertes, foto's en ingevoerde gegevens binnen 30 dagen.</li>
            <li>Facturen en betaalgegevens bewaren we 7 jaar, omdat de wet dat verplicht.</li>
            <li>Een lopend abonnement stopt. Verwijderen kun je niet terugdraaien.</li>
          </ul>
          <p>Meer hierover lees je in onze <a className="lnk" href="/privacy">privacyverklaring</a>.</p>
        </div>
      </section>
      <style>{`
        .av-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 64px; margin-top: 64px; }
        .av-h { font-size: 40px; }
        .av-steps { list-style: none; margin: 24px 0 0; padding: 0; border-bottom: 1px solid #E2E2EA; }
        .av-steps li { display: grid; grid-template-columns: 56px minmax(0,1fr); gap: 16px; padding: 24px 0; border-top: 1px solid #E2E2EA; }
        .av-steps .nr { font-family: var(--mono); font-size: 20px; color: var(--spring); }
        .av-steps strong { display: block; font-size: 18px; font-weight: 600; }
        .av-steps span span { display: block; margin-top: 6px; font-size: 16px; line-height: 1.6; color: var(--sub); }
        .av-box { margin-top: 72px; padding: 40px; border-radius: 20px; background: var(--tint); max-width: 900px; }
        .av-box ul { margin: 20px 0 0; padding-left: 20px; font-size: 16px; line-height: 1.8; }
        .av-box p { margin: 20px 0 0; font-size: 15px; color: var(--sub); }
        @media (max-width: 860px) {
          .av-grid { grid-template-columns: minmax(0,1fr); gap: 48px; margin-top: 48px; }
          .av-h { font-size: 32px; }
          .av-steps li { grid-template-columns: 40px minmax(0,1fr); }
          .av-box { margin-top: 48px; padding: 24px 20px; }
        }
      `}</style>
    </SubPage>
  );
}
