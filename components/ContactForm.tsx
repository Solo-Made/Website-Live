"use client";

import { useRef, useState } from "react";

const MAX_FILES = 3;
const MAX_EDGE = 1800;

// Verkleint een foto in de browser tot max. 1800 px en JPEG, zodat drie
// telefoonfoto's samen onder de uploadgrens blijven. Lukt dat niet (bijv.
// HEIC in Chrome), dan gaat het origineel mee.
async function shrink(file: File): Promise<File> {
  try {
    const bmp = await createImageBitmap(file);
    const s = Math.min(1, MAX_EDGE / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * s);
    c.height = Math.round(bmp.height * s);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob: Blob | null = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.82));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

export default function ContactForm() {
  const [mode, setMode] = useState<"mail" | "bel">("mail");
  const [files, setFiles] = useState<File[]>([]);
  const [state, setState] = useState<"open" | "busy" | "sent">("open");
  const [error, setError] = useState("");
  const started = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  const addFiles = async (list: FileList | null) => {
    if (!list) return;
    setError("");
    const incoming = Array.from(list).filter((f) => f.type.startsWith("image/") || /\.hei[cf]$/i.test(f.name));
    const tooBig = incoming.find((f) => f.size > 10 * 1024 * 1024);
    if (tooBig) setError(`${tooBig.name} is groter dan 10 MB.`);
    const ok = incoming.filter((f) => f.size <= 10 * 1024 * 1024);
    const shrunk = await Promise.all(ok.map(shrink));
    setFiles((prev) => [...prev, ...shrunk].slice(0, MAX_FILES));
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    fd.set("mode", mode);
    fd.set("t", String(started.current));
    fd.delete("foto");
    files.forEach((f) => fd.append("foto", f));
    setState("busy");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Versturen lukt nu niet. Mail ons op support@calcuu.com.");
      setState("sent");
    } catch (err) {
      setError((err as Error).message);
      setState("open");
    }
  };

  if (state === "sent") {
    return (
      <div className="cf-box" role="status">
        <p className="lbl">Verstuurd</p>
        <h2 className="big" style={{ marginTop: 20, fontSize: "clamp(36px, 4vw, 48px)" }}>Bedankt,<br />we hebben je vraag.</h2>
        <p style={{ margin: "20px 0 0", fontSize: 17, lineHeight: 1.6, color: "var(--sub)" }}>
          {mode === "bel"
            ? "We bellen je op een werkdag terug. Je krijgt ook een bevestiging per mail."
            : "Je krijgt zo snel mogelijk antwoord per mail. Je krijgt ook een bevestiging in je inbox."}
        </p>
        <button type="button" className="btn btn-line" style={{ marginTop: 28, minHeight: 48 }} onClick={() => { formRef.current?.reset(); setFiles([]); started.current = Date.now(); setState("open"); }}>
          Nog een vraag stellen
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="cf-box cf" onSubmit={submit} aria-label="Contactformulier">
      <p className="lbl">Stel je vraag</p>
      <fieldset>
        <legend>Hoe wil je antwoord?</legend>
        <div className="cf-toggle">
          <button type="button" aria-pressed={mode === "mail"} onClick={() => setMode("mail")}>Mail me terug</button>
          <button type="button" aria-pressed={mode === "bel"} onClick={() => setMode("bel")}>Bel me terug</button>
        </div>
      </fieldset>
      <label>Naam<input name="naam" type="text" autoComplete="name" placeholder="Je naam" required maxLength={120} /></label>
      <label>E-mailadres<input name="email" type="email" autoComplete="email" placeholder="Het e-mailadres van je account" required maxLength={200} /></label>
      {mode === "bel" && (
        <label>Telefoonnummer<input name="tel" type="tel" autoComplete="tel" placeholder="06 12345678" required minLength={8} maxLength={40} /></label>
      )}
      <label>Je vraag<textarea name="vraag" rows={4} placeholder="Bijvoorbeeld: hoe voeg ik een collega toe?" required maxLength={5000} /></label>
      <div className="cf-files">
        <span className="cf-lbl">Foto of schermafbeelding <span>(optioneel)</span></span>
        <label
          className="cf-drop"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5B29DE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="M21 16l-5-5-8 8" /></svg>
          <span><strong>Kies een foto of sleep hem hierheen</strong><span>Maximaal 3 afbeeldingen, JPG, PNG of HEIC, tot 10 MB per stuk</span></span>
          <input type="file" accept="image/*,.heic,.heif" multiple className="sr-only" disabled={files.length >= MAX_FILES} onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
        </label>
        {files.length > 0 && (
          <ul className="cf-list">
            {files.map((f, i) => (
              <li key={i}>
                <span>{f.name}</span>
                <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label={`${f.name} verwijderen`}>Verwijder</button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, overflow: "hidden" }}>
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {error && <p className="cf-error" role="alert">{error}</p>}
      <button type="submit" className="btn" disabled={state === "busy"}>{state === "busy" ? "Bezig met versturen…" : "Verstuur"}</button>
      <p className="cf-fine">We gebruiken je gegevens alleen om je vraag te beantwoorden. Zie onze <a className="lnk" href="/privacy">privacyverklaring</a>.</p>
    </form>
  );
}
