export const SITE_URL = "https://www.calcuu.com";

export const APP_STORE_URL =
  "https://apps.apple.com/nl/app/calcuu-app-voor-schilders/id1609226426";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.calcuu.calcuu";

export const COMPANY = {
  name: "Calcuu B.V.",
  street: "John de Visserhof 4",
  postalCode: "1621 PS",
  city: "Hoorn",
  kvk: "93209649",
  btw: "NL866313527B01",
  email: "support@calcuu.com",
};

export const FAQS: [string, string][] = [
  ["Kan ik Calcuu gratis proberen?", "Ja. 14 dagen gratis, zonder creditcard. Daarna kies je zelf of je doorgaat."],
  ["Kunnen mijn collega’s ook uren schrijven?", "Ja. Jij en 2 collega’s zitten in het abonnement. Elke extra medewerker kost € 5 per maand. Iedereen schrijft zijn uren op het juiste project."],
  ["Kan ik ook zzp’ers die ik inhuur laten meewerken?", "Ja. Ook ingehuurde zzp’ers gebruiken de app en schrijven hun uren op jouw projecten. Ze tellen mee als medewerker, net als een collega: jij en 2 anderen zitten in het abonnement, elke extra persoon kost € 5 per maand."],
  ["Kan ik mijn eigen prijzen gebruiken?", "Ja. Je stelt je eigen tarieven in. Calcuu rekent daar elke calculatie mee uit."],
  ["Hoe nauwkeurig rekent Calcuu?", "Calcuu rekent met jouw maten en jouw tarieven. Elke regel kun je controleren en aanpassen voordat de offerte weggaat."],
  ["Hoe krijgt de klant de offerte?", "Als PDF, per e-mail vanuit de app."],
  ["Werkt het op iPhone en Android?", "Ja. Calcuu staat in de App Store en in Google Play."],
  ["Kan ik opzeggen wanneer ik wil?", "Ja. Een maandabonnement zeg je op wanneer je wilt. Geen verborgen kosten."],
];

export const SUPPORT_FAQS: { q: string; a: string; link?: { href: string; label: string; before: string; after: string } }[] = [
  { q: "Hoe voeg ik een collega of zzp'er toe?", a: "Ga naar Instellingen > Mijn team. Daar nodig je iemand uit met zijn e-mailadres. Jij en 2 anderen zitten in je abonnement; elke extra persoon kost € 5 per maand." },
  { q: "Hoe stel ik mijn eigen prijzen en uurlonen in?", a: "Ga naar Instellingen > Prijzen en uren. Onder Prijzen pas je je tarieven aan, onder Uurlonen je uurprijs. Nieuwe calculaties rekenen daarna met jouw bedragen." },
  { q: "Hoe zet ik mijn logo en teksten op de offerte?", a: "Ga naar Instellingen > Offerte-opmaak > Huisstijl en teksten. Je bedrijfsgegevens pas je aan onder Instellingen > Mijn bedrijf." },
  { q: "Hoe koppel ik mijn Leica-afstandsmeter?", a: "Zet Bluetooth aan op je telefoon en ga naar Instellingen > Meetapparaat. Volg daar de stappen om de meter te koppelen." },
  { q: "Kan ik de rondleiding nog een keer zien?", a: "Ja. Ga naar Instellingen > Hulp > Rondleiding opnieuw." },
  { q: "Hoe zeg ik mijn abonnement op?", a: "Ga naar Instellingen > Account & abonnement. Een maandabonnement stopt aan het einde van de lopende maand." },
  { q: "Hoe verwijder ik mijn account?", a: "Ga naar Instellingen > Account & abonnement > Account verwijderen. Kun je niet meer inloggen? Lees dan", link: { href: "/account-verwijderen", label: "Account verwijderen", before: "", after: "." } },
];
