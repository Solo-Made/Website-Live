import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";

export const metadata: Metadata = {
  title: "Algemene voorwaarden",
  description: "De algemene voorwaarden van Calcuu voor het gebruik van de app en je abonnement, met de verwerkersafspraken.",
  alternates: { canonical: "/voorwaarden" },
};

export default function Voorwaarden() {
  return (
    <SubPage>
      <section className="wrap page-hero" style={{ paddingBottom: 32 }}>
        <p className="lbl">Voorwaarden</p>
        <h1 className="big" style={{ fontSize: "clamp(48px, 7vw, 96px)" }}>Algemene<br />voorwaarden</h1>
        <p className="lead" style={{ marginTop: 28, maxWidth: 640 }}>De afspraken voor het gebruik van de Calcuu-app en je abonnement.</p>
      </section>
      <article className="wrap">
        <div className="legal">
          <p className="meta">Versie 1.0 · december 2026</p>

          <h2>1. Wie we zijn</h2>
          <p>Calcuu B.V., John de Visserhof 4, 1621 PS Hoorn. KvK 93209649. Btw NL866313527B01. E-mail: <a className="lnk" href="mailto:support@calcuu.com">support@calcuu.com</a>.</p>

          <h2>2. Begrippen</h2>
          <ul>
            <li><strong>Calcuu:</strong> Calcuu B.V.</li>
            <li><strong>De app:</strong> de Calcuu-app voor iPhone, Android en de bijbehorende webomgeving.</li>
            <li><strong>Klant:</strong> het bedrijf of de zelfstandige die een account aanmaakt of een abonnement afsluit.</li>
            <li><strong>Gebruiker:</strong> iedereen die via het account van de klant de app gebruikt, zoals medewerkers en ingehuurde zzp'ers.</li>
            <li><strong>Abonnement:</strong> het recht om de app te gebruiken tegen betaling.</li>
          </ul>

          <h2>3. Voor wie deze voorwaarden gelden</h2>
          <ol>
            <li>Deze voorwaarden gelden voor elk gebruik van de app en elk abonnement.</li>
            <li>Calcuu is bedoeld voor bedrijven en zelfstandigen. Je sluit een abonnement af als ondernemer, niet als consument.</li>
            <li>Voorwaarden van de klant gelden niet, tenzij we dat schriftelijk afspreken.</li>
          </ol>

          <h2>4. Account</h2>
          <ol>
            <li>Je maakt een account aan met een geldig e-mailadres. De gegevens die je invult, moeten kloppen.</li>
            <li>Je houdt je inloggegevens geheim. Wat er via je account gebeurt, valt onder jouw verantwoordelijkheid.</li>
            <li>Je kunt medewerkers en ingehuurde zzp'ers toegang geven. Jij zorgt dat zij deze voorwaarden volgen.</li>
          </ol>

          <h2>5. Proefperiode</h2>
          <ol>
            <li>Een nieuw account krijgt 14 dagen gratis toegang tot alle functies. Je hoeft daarvoor geen betaalgegevens in te vullen.</li>
            <li>Na de proefperiode kun je de app pas weer gebruiken als je een abonnement kiest. Je gegevens bewaren we nog 30 dagen.</li>
          </ol>

          <h2>6. Abonnement en prijzen</h2>
          <ol>
            <li>Je kiest een maand- of jaarabonnement. De actuele prijzen staan op calcuu.com en in de app. Alle prijzen zijn exclusief btw.</li>
            <li>In het abonnement zitten de klant en 2 gebruikers. Elke extra gebruiker kost € 5 per maand, ook als dat een ingehuurde zzp'er is.</li>
            <li>Een maandabonnement loopt per maand en wordt elke maand verlengd.</li>
            <li>Een jaarabonnement loopt 12 maanden en wordt daarna steeds met 12 maanden verlengd.</li>
            <li>We mogen de prijzen één keer per jaar aanpassen. We laten het je minimaal 30 dagen van tevoren weten. Ga je niet akkoord, dan kun je opzeggen tegen de datum waarop de nieuwe prijs ingaat.</li>
          </ol>

          <h2>7. Betaling</h2>
          <ol>
            <li>Je betaalt vooraf, per maand of per jaar, via onze betaalpartner Mollie.</li>
            <li>Je krijgt voor elke betaling een factuur per e-mail.</li>
            <li>Mislukt een betaling, dan proberen we het opnieuw en sturen we je een bericht. Is er na 14 dagen nog niet betaald, dan mogen we je toegang tot de app tijdelijk blokkeren. Je gegevens blijven bewaard.</li>
          </ol>

          <h2>8. Gebruik van de app</h2>
          <ol>
            <li>Je gebruikt de app alleen voor je eigen bedrijf en volgens de wet.</li>
            <li>Je mag de app niet kopiëren, doorverkopen, aanpassen of proberen te omzeilen.</li>
            <li>Calcuu rekent met de maten en tarieven die jij invult. Jij controleert een calculatie of offerte voordat je die naar je klant stuurt. Calcuu is niet verantwoordelijk voor de prijzen die jij aan je klanten geeft.</li>
          </ol>

          <h2>9. Beschikbaarheid en onderhoud</h2>
          <ol>
            <li>We doen ons best om de app altijd beschikbaar te houden, maar kunnen dat niet garanderen.</li>
            <li>Gepland onderhoud doen we zoveel mogelijk buiten werktijden en kondigen we vooraf aan.</li>
            <li>We mogen de app verbeteren en functies aanpassen. Verdwijnt een functie die je dagelijks gebruikt, dan laten we dat minimaal 30 dagen van tevoren weten.</li>
          </ol>

          <h2>10. Je gegevens</h2>
          <ol>
            <li>De gegevens die je in de app zet, blijven van jou. Je kunt ze op elk moment exporteren.</li>
            <li>Calcuu gebruikt je gegevens alleen om de app te laten werken. Hoe we met persoonsgegevens omgaan, staat in onze <a className="lnk" href="/privacy">privacyverklaring</a>.</li>
            <li>Zet je gegevens van klanten, medewerkers of zzp'ers in de app, dan verwerkt Calcuu die in jouw opdracht. De afspraken daarover staan in de bijlage Verwerkersafspraken.</li>
          </ol>

          <h2>11. Intellectueel eigendom</h2>
          <p>De app, het merk Calcuu, de software en de vormgeving zijn van Calcuu B.V. Je krijgt het recht om de app te gebruiken zolang je abonnement loopt. Dat recht is niet overdraagbaar.</p>

          <h2>12. Aansprakelijkheid</h2>
          <ol>
            <li>Calcuu is alleen aansprakelijk voor directe schade die ontstaat doordat Calcuu tekortschiet.</li>
            <li>Die aansprakelijkheid is beperkt tot het bedrag dat je in de 12 maanden voor de schade aan Calcuu hebt betaald.</li>
            <li>Calcuu is niet aansprakelijk voor indirecte schade, zoals gemiste omzet, verkeerde offertes of verloren tijd.</li>
            <li>Deze beperkingen gelden niet bij opzet of bewuste roekeloosheid van Calcuu.</li>
          </ol>

          <h2>13. Overmacht</h2>
          <p>Kan Calcuu door overmacht niet leveren, bijvoorbeeld door een storing bij een hostingpartij of een grote internetstoring, dan hoeft Calcuu de schade niet te vergoeden. Duurt de overmacht langer dan 30 dagen, dan mogen we allebei het abonnement opzeggen.</p>

          <h2>14. Opzeggen en beëindigen</h2>
          <ol>
            <li>Een maandabonnement zeg je op tegen het einde van de lopende maand.</li>
            <li>Een jaarabonnement zeg je op tegen het einde van de lopende termijn. Je krijgt geen geld terug voor de rest van het jaar.</li>
            <li>Opzeggen kan in de app of per e-mail naar support@calcuu.com.</li>
            <li>Calcuu mag je account blokkeren of beëindigen als je deze voorwaarden ernstig overtreedt of na herinnering niet betaalt.</li>
            <li>Na het einde van je abonnement kun je je gegevens nog 30 dagen exporteren. Daarna verwijderen we ze, behalve wat we volgens de wet moeten bewaren.</li>
          </ol>

          <h2>15. Wijzigingen van deze voorwaarden</h2>
          <p>We mogen deze voorwaarden aanpassen. Belangrijke wijzigingen laten we je minimaal 30 dagen van tevoren weten. Ga je niet akkoord, dan kun je opzeggen voordat ze ingaan.</p>

          <h2>16. Toepasselijk recht</h2>
          <p>Op deze voorwaarden geldt Nederlands recht. Een geschil leggen we voor aan de rechtbank Noord-Holland, tenzij de wet een andere rechter aanwijst. We proberen er altijd eerst samen uit te komen.</p>

          <h2>Bijlage: Verwerkersafspraken</h2>
          <p>Deze afspraken gelden als je persoonsgegevens van anderen in Calcuu zet, zoals klanten, medewerkers of ingehuurde zzp'ers. Jij bent dan verwerkingsverantwoordelijke, Calcuu is verwerker (artikel 28 AVG).</p>
          <table>
            <thead><tr><th>Onderwerp</th><th>Afspraak</th></tr></thead>
            <tbody>
              <tr><td>Welke gegevens</td><td>Namen, adressen, e-mailadressen en telefoonnummers van klanten; namen en gewerkte uren van medewerkers en zzp'ers; foto's bij projecten</td></tr>
              <tr><td>Doel</td><td>Alleen om de app voor jou te laten werken. Calcuu gebruikt deze gegevens nooit voor eigen doeleinden.</td></tr>
              <tr><td>Instructies</td><td>Calcuu verwerkt alleen volgens jouw instructies, zoals je die via de app geeft</td></tr>
              <tr><td>Geheimhouding</td><td>Iedereen bij Calcuu die bij de gegevens kan, heeft een geheimhoudingsplicht</td></tr>
              <tr><td>Beveiliging</td><td>Versleutelde verbinding (HTTPS), toegang alleen voor wie het nodig heeft, opslag bij een hostingpartij met een verwerkersovereenkomst</td></tr>
              <tr><td>Subverwerkers</td><td>DigitalOcean (hosting), SendGrid (servicemails). Een nieuwe subverwerker melden we 30 dagen van tevoren; je mag bezwaar maken</td></tr>
              <tr><td>Datalek</td><td>Calcuu meldt een datalek binnen 48 uur nadat we het ontdekken, zodat jij binnen 72 uur kunt melden bij de Autoriteit Persoonsgegevens</td></tr>
              <tr><td>Rechten van betrokkenen</td><td>Calcuu helpt je om verzoeken om inzage, correctie of verwijdering te beantwoorden</td></tr>
              <tr><td>Einde</td><td>Na het einde van je abonnement verwijdert Calcuu de gegevens binnen 30 dagen, tenzij de wet bewaren verplicht</td></tr>
              <tr><td>Controle</td><td>Je mag één keer per jaar vragen hoe Calcuu de gegevens beveiligt; we geven je dan een schriftelijk overzicht</td></tr>
            </tbody>
          </table>
        </div>
      </article>
    </SubPage>
  );
}
