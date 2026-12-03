import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";

export const metadata: Metadata = {
  title: "Privacyverklaring",
  description: "Welke gegevens Calcuu verwerkt als je de app of calcuu.com gebruikt, waarom, met wie we ze delen en wat je rechten zijn.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <SubPage>
      <section className="wrap page-hero" style={{ paddingBottom: 32 }}>
        <p className="lbl">Privacy</p>
        <h1 className="big" style={{ fontSize: "clamp(48px, 7vw, 96px)" }}>Privacy&shy;verklaring</h1>
        <p className="lead" style={{ marginTop: 28, maxWidth: 640 }}>Welke gegevens Calcuu verwerkt als je de app of calcuu.com gebruikt, waarom, en wat je rechten zijn.</p>
      </section>
      <article className="wrap">
        <div className="legal">
          <p className="meta">Versie 1.1 · december 2026</p>

          <h2>1. Wie is verantwoordelijk</h2>
          <p>Calcuu B.V., John de Visserhof 4, 1621 PS Hoorn, Nederland. KvK 93209649. E-mail: <a className="lnk" href="mailto:support@calcuu.com">support@calcuu.com</a>.</p>

          <h2>2. Welke gegevens we verwerken</h2>
          <h3>Account</h3>
          <ul>
            <li>Naam, e-mailadres en wachtwoord (versleuteld opgeslagen)</li>
            <li>Bedrijfsgegevens die je invult, zoals bedrijfsnaam, adres en logo</li>
          </ul>
          <h3>Wat je in de app invoert</h3>
          <ul>
            <li>Projecten, calculaties, offertes, materialen en uren</li>
            <li>Gegevens van je klanten, zoals naam, adres en e-mailadres</li>
            <li>Uren en namen van collega's en ingehuurde zzp'ers die je toevoegt</li>
            <li>Foto's die je maakt of kiest om bij een offerte of project te bewaren</li>
          </ul>
          <h3>Abonnement en betaling</h3>
          <ul>
            <li>Abonnementsvorm, betaalstatus en factuurgegevens</li>
            <li>Je betaling loopt via Mollie. Calcuu ontvangt geen volledige rekening- of kaartnummers.</li>
          </ul>
          <h3>Technische gegevens</h3>
          <ul>
            <li>Besturingssysteem, app-versie en IP-adres</li>
            <li>Foutmeldingen en het tijdstip waarop een storing optrad</li>
            <li>Op Android: via welke link of campagne je de app hebt gedownload (installatiebron)</li>
          </ul>
          <h3>Bluetooth-laser</h3>
          <ul>
            <li>Als je een Leica-afstandsmeter koppelt: de Bluetooth-ID van het apparaat en de meetgegevens</li>
          </ul>
          <h3>Locatie</h3>
          <ul>
            <li>Alleen op het moment dat je op &quot;Adres automatisch invullen&quot; tikt, om het adres van een project in te vullen. Calcuu gebruikt je locatie nooit op de achtergrond en slaat je bewegingen niet op.</li>
          </ul>
          <h3>Contactformulier</h3>
          <ul>
            <li>Als je een vraag stelt via calcuu.com/support: je naam, e-mailadres, je vraag, eventueel je telefoonnummer en de foto's die je meestuurt</li>
          </ul>

          <h2>3. Waarvoor en op welke grondslag</h2>
          <table>
            <thead><tr><th>Doel</th><th>Grondslag (AVG art. 6 lid 1)</th></tr></thead>
            <tbody>
              <tr><td>Je account en de app laten werken</td><td>Uitvoering van de overeenkomst (b)</td></tr>
              <tr><td>Abonnement afrekenen en facturen bewaren</td><td>Overeenkomst (b) en wettelijke plicht (c)</td></tr>
              <tr><td>Storingen oplossen en de app beveiligen</td><td>Gerechtvaardigd belang (f)</td></tr>
              <tr><td>Servicemails, zoals bevestigingen en belangrijke meldingen</td><td>Uitvoering van de overeenkomst (b)</td></tr>
              <tr><td>Je vraag via het contactformulier beantwoorden</td><td>Gerechtvaardigd belang (f)</td></tr>
              <tr><td>Nieuws en tips per e-mail</td><td>Gerechtvaardigd belang bij klanten (f); je kunt je altijd afmelden</td></tr>
              <tr><td>Locatie, camera, foto's en Bluetooth</td><td>Alleen als je daar in de app toestemming voor geeft (a)</td></tr>
            </tbody>
          </table>

          <h2>4. Gegevens van je klanten en collega's</h2>
          <p>Gegevens die je over je klanten, collega's of ingehuurde zzp'ers in Calcuu zet, verwerken wij in jouw opdracht. Jij bent daarvoor verantwoordelijk, Calcuu is verwerker. De afspraken daarover staan in onze <a className="lnk" href="/voorwaarden">algemene voorwaarden</a>.</p>

          <h2>5. Machtigingen in de app</h2>
          <p>De app vraagt alleen toestemming als je een functie gebruikt die het nodig heeft. Je kunt elke toestemming intrekken in de instellingen van je telefoon.</p>
          <table>
            <thead><tr><th>Machtiging</th><th>Waarvoor</th></tr></thead>
            <tbody>
              <tr><td>Camera</td><td>Een foto maken om bij een offerte of project te bewaren</td></tr>
              <tr><td>Foto's</td><td>Een bestaande foto of je bedrijfslogo kiezen</td></tr>
              <tr><td>Locatie</td><td>Het adres van een project automatisch invullen</td></tr>
              <tr><td>Bluetooth</td><td>Een Leica-afstandsmeter koppelen</td></tr>
              <tr><td>Meldingen</td><td>Herinneringen en belangrijke meldingen tonen</td></tr>
              <tr><td>Internet</td><td>Je gegevens opslaan en synchroniseren</td></tr>
            </tbody>
          </table>

          <h2>6. Met wie we gegevens delen</h2>
          <p>We verkopen je gegevens niet en delen ze niet voor reclame. We werken met deze dienstverleners, elk met een verwerkersovereenkomst:</p>
          <table>
            <thead><tr><th>Dienstverlener</th><th>Waarvoor</th><th>Waar</th></tr></thead>
            <tbody>
              <tr><td>DigitalOcean</td><td>Hosting en opslag van app-gegevens en foto's</td><td>Datacentrum Amsterdam (AMS3)</td></tr>
              <tr><td>Vercel</td><td>Hosting van de website calcuu.com en anonieme bezoekstatistieken</td><td>EU en Verenigde Staten</td></tr>
              <tr><td>Mollie</td><td>Betalingen voor je abonnement (voor betaalgegevens deels zelf verantwoordelijk, bijvoorbeeld voor fraudecontrole)</td><td>Nederland</td></tr>
              <tr><td>SendGrid (Twilio)</td><td>Servicemails, zoals bevestigingen, en berichten via het contactformulier</td><td>Verenigde Staten</td></tr>
              <tr><td>MailerLite</td><td>Nieuwsbrief en tips</td><td>EU</td></tr>
              <tr><td>Apple en Google</td><td>Downloaden en bijwerken van de app via hun stores</td><td>Volgens hun eigen voorwaarden</td></tr>
            </tbody>
          </table>
          <p>Gaan gegevens naar een land buiten de EU, dan gebeurt dat op basis van het EU-VS Data Privacy Framework of de standaardcontractbepalingen van de Europese Commissie.</p>

          <h2>7. Wat we niet verzamelen</h2>
          <ul>
            <li>Je contactenlijst</li>
            <li>Microfoon of geluidsopnames</li>
            <li>Sms of belgegevens</li>
            <li>Volledige rekening- of kaartnummers</li>
          </ul>

          <h2>8. Beveiliging</h2>
          <p>Gegevens gaan versleuteld (HTTPS) tussen de app en onze servers. Alleen medewerkers die het nodig hebben voor hun werk, hebben toegang. Beveilig je telefoon zelf met een code of gezichtsherkenning.</p>

          <h2>9. Hoe lang we gegevens bewaren</h2>
          <ul>
            <li>Accountgegevens en wat je invoert: zolang je account bestaat.</li>
            <li>Technische gegevens: maximaal 3 jaar, daarna verwijderd of geanonimiseerd.</li>
            <li>Berichten via het contactformulier: tot je vraag is afgehandeld, daarna maximaal 2 jaar.</li>
            <li>Facturen en betaalgegevens: 7 jaar, omdat de wet dat verplicht.</li>
          </ul>

          <h2>10. Je account verwijderen</h2>
          <p>Je kunt je account op elk moment verwijderen.</p>
          <ul>
            <li><strong>In de app:</strong> Instellingen &gt; Account &amp; abonnement &gt; Account verwijderen</li>
            <li><strong>Per e-mail:</strong> stuur een bericht naar support@calcuu.com met als onderwerp &quot;Account verwijderen&quot;, vanaf het e-mailadres van je account.</li>
          </ul>
          <p>We verwerken je verzoek binnen 30 dagen. Je account, projecten, foto's en ingevoerde gegevens worden dan definitief gewist. Facturen en betaalgegevens bewaren we tot de wettelijke termijn van 7 jaar voorbij is. Verwijderen kun je niet terugdraaien. Zie ook <a className="lnk" href="/account-verwijderen">Account verwijderen</a>.</p>

          <h2>11. De website calcuu.com</h2>
          <p>Als je je via calcuu.com aanmeldt of betaalt, verwerken we dezelfde gegevens als in de app. Om te zien hoe bezoekers de site gebruiken, gebruiken we Vercel Web Analytics. Dat werkt zonder cookies en zonder gegevens waarmee we je kunnen herkennen: we zien alleen hoeveel bezoekers er zijn, welke pagina's ze bekijken en via welke site ze komen. De website plaatst geen tracking- of advertentiecookies.</p>

          <h2>12. Je rechten</h2>
          <p>Je hebt recht op inzage, correctie, verwijdering, beperking, overdracht van je gegevens en bezwaar tegen de verwerking. Gaf je toestemming, dan kun je die altijd intrekken. Mail je verzoek naar support@calcuu.com; je krijgt binnen een maand antwoord. Ben je het niet eens met hoe we met je gegevens omgaan, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.</p>

          <h2>13. Leeftijd</h2>
          <p>Calcuu is bedoeld voor ondernemers en hun medewerkers. De app is niet bedoeld voor kinderen onder de 16 jaar.</p>

          <h2>14. Wijzigingen</h2>
          <p>We passen deze verklaring aan als de app of de wet verandert. Bij belangrijke wijzigingen laten we het je weten via de app of per e-mail. De datum bovenaan laat zien wanneer de laatste versie is gepubliceerd.</p>

          <h2>15. Contact</h2>
          <p>Calcuu B.V. · John de Visserhof 4 · 1621 PS Hoorn · KvK 93209649 · Btw NL866313527B01 · <a className="lnk" href="mailto:support@calcuu.com">support@calcuu.com</a></p>
        </div>
      </article>
    </SubPage>
  );
}
