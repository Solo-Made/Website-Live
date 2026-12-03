import { NextResponse } from "next/server";

// Contactformulier van /support. Verstuurt via SendGrid naar support@calcuu.com,
// met de vraagsteller als reply-to. Nodig in Vercel:
//   SENDGRID_API_KEY  — dezelfde sleutel als de backend
//   SENDER_EMAIL      — het goedgekeurde afzenderadres in SendGrid
//   SUPPORT_EMAIL     — optioneel, standaard support@calcuu.com

export const runtime = "nodejs";

const MAX_FILES = 3;
const MAX_TOTAL = 4 * 1024 * 1024; // Vercel staat ~4,5 MB per verzoek toe
const ALLOWED = ["image/jpeg", "image/png", "image/heic", "image/heif", "image/webp"];

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Ongeldig formulier." }, { status: 400 });
  }

  // Spamfilter: verborgen veld moet leeg zijn en het invullen moet minstens 3 seconden duren.
  const honeypot = String(form.get("website") ?? "");
  const started = Number(form.get("t") ?? 0);
  if (honeypot || !started || Date.now() - started < 3000) {
    return NextResponse.json({ ok: true });
  }

  const mode = form.get("mode") === "bel" ? "bel" : "mail";
  const naam = String(form.get("naam") ?? "").trim().slice(0, 120);
  const email = String(form.get("email") ?? "").trim().slice(0, 200);
  const tel = String(form.get("tel") ?? "").trim().slice(0, 40);
  const vraag = String(form.get("vraag") ?? "").trim().slice(0, 5000);

  if (!naam || !vraag || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || (mode === "bel" && tel.length < 8)) {
    return NextResponse.json({ error: "Vul alle velden goed in." }, { status: 400 });
  }

  const files = form.getAll("foto").filter((f): f is File => f instanceof File && f.size > 0).slice(0, MAX_FILES);
  let total = 0;
  const attachments: { content: string; filename: string; type: string; disposition: "attachment" }[] = [];
  for (const f of files) {
    if (!ALLOWED.includes(f.type)) return NextResponse.json({ error: "Alleen afbeeldingen (JPG, PNG of HEIC)." }, { status: 400 });
    total += f.size;
    if (total > MAX_TOTAL) return NextResponse.json({ error: "De foto's zijn samen te groot." }, { status: 413 });
    const buf = Buffer.from(await f.arrayBuffer());
    attachments.push({ content: buf.toString("base64"), filename: f.name.replace(/[^\w.\-]/g, "_").slice(0, 80) || "foto.jpg", type: f.type, disposition: "attachment" });
  }

  const key = process.env.SENDGRID_API_KEY;
  const from = process.env.SENDER_EMAIL;
  const to = process.env.SUPPORT_EMAIL || "support@calcuu.com";
  if (!key || !from) {
    console.error("contact: SENDGRID_API_KEY of SENDER_EMAIL ontbreekt");
    return NextResponse.json({ error: "Versturen lukt nu niet. Mail ons op support@calcuu.com." }, { status: 503 });
  }

  const subject = `${mode === "bel" ? "Terugbelverzoek" : "Vraag"} via calcuu.com: ${naam}`;
  const text = [
    `Antwoord: ${mode === "bel" ? "bel terug" : "mail terug"}`,
    `Naam: ${naam}`,
    `E-mail: ${email}`,
    mode === "bel" ? `Telefoon: ${tel}` : "",
    "",
    vraag,
    "",
    attachments.length ? `${attachments.length} foto('s) bijgevoegd.` : "",
  ].filter((l, i) => l !== "" || i > 3).join("\n");

  const send = (body: object) =>
    fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

  const res = await send({
    personalizations: [{ to: [{ email: to }] }],
    from: { email: from, name: "Calcuu website" },
    reply_to: { email, name: naam },
    subject,
    content: [{ type: "text/plain", value: text }],
    ...(attachments.length ? { attachments } : {}),
  });
  if (!res.ok) {
    console.error("contact: SendGrid", res.status, await res.text());
    return NextResponse.json({ error: "Versturen lukt nu niet. Mail ons op support@calcuu.com." }, { status: 502 });
  }

  // Bevestiging aan de vraagsteller. Mislukt die, dan is de vraag toch binnen.
  const bevestiging = mode === "bel"
    ? "We bellen je op een werkdag terug op het nummer dat je opgaf."
    : "Je krijgt zo snel mogelijk antwoord per mail.";
  await send({
    personalizations: [{ to: [{ email, name: naam }] }],
    from: { email: from, name: "Calcuu" },
    reply_to: { email: to },
    subject: "We hebben je vraag ontvangen",
    content: [
      { type: "text/plain", value: `Hoi ${naam},\n\nBedankt voor je bericht. ${bevestiging}\n\nJe vraag:\n${vraag}\n\nCalcuu\nsupport@calcuu.com` },
      { type: "text/html", value: `<p>Hoi ${esc(naam)},</p><p>Bedankt voor je bericht. ${bevestiging}</p><p style="color:#686876">Je vraag:<br>${esc(vraag).replace(/\n/g, "<br>")}</p><p>Calcuu<br>support@calcuu.com</p>` },
    ],
  }).catch(() => {});

  return NextResponse.json({ ok: true });
}
