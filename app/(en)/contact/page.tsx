"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "../../content";
import { MUSIC_CREDIT, SoundControl } from "../../sound";

const TOPICS = ["A new product", "Redesign or rebuild", "Angular team help", "A full-time role", "Something else"];

export default function ContactPage() {
  const cl = site.closing;
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const t = localStorage.getItem("ab-theme");
      if (t === "dark" || t === "light") setTheme(t);
    } catch {}
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const bg = theme === "dark" ? "#0C0C0A" : "#F1F0EA";
    root.style.background = bg;
    root.dataset.bg = theme === "dark" ? "dark" : "paper";
    try {
      localStorage.setItem("ab-theme", theme);
    } catch {}
    return () => {
      root.style.background = "";
    };
  }, [theme]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const message = String(f.get("message") || "").trim();
    const errors: Record<string, string> = {};
    if (!name) errors.name = "Tell me who you are.";
    if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "I need a valid email to reply to.";
    if (message.length < 10) errors.message = "A sentence or two is enough.";
    setErr(errors);
    if (Object.keys(errors).length) return;
    const subject = `${topic}: message from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${cl.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="contact" data-theme={theme}>
      <header className="c-top">
        <Link className="mark" href="/" aria-label="Back to the portfolio">
          AB<span>.</span>
        </Link>
        <Link className="c-back" href="/">← Back to portfolio</Link>
        <SoundControl />
      </header>

      <main className="c-main">
        <section className="c-lead">
          <p className="eyebrow">Contact</p>
          <h1>
            Let’s make the next thing<br />work beautifully<em>.</em>
          </h1>
          <ul className="c-links">
            <li><span>Email</span><a href={`mailto:${cl.email}`}>{cl.email}</a></li>
            <li><span>WhatsApp</span><a href={cl.whatsapp} target="_blank" rel="noreferrer">{cl.phoneLabel}</a></li>
            <li><span>Based in</span><b>{cl.location}</b></li>
            <li><span>Elsewhere</span><div className="c-else"><a href={cl.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={cl.github} target="_blank" rel="noreferrer">GitHub</a></div></li>
          </ul>
        </section>

        <form className="c-form" onSubmit={submit} noValidate>
          <label className="c-field">
            <span><i>01</i> Your name</span>
            <input name="name" autoComplete="name" placeholder="Jane Doe" aria-invalid={!!err.name} />
            {err.name && <em role="alert">{err.name}</em>}
          </label>
          <label className="c-field">
            <span><i>02</i> Your email</span>
            <input name="email" type="email" autoComplete="email" placeholder="jane@company.com" aria-invalid={!!err.email} />
            {err.email && <em role="alert">{err.email}</em>}
          </label>
          <fieldset className="c-field c-topics">
            <legend><i>03</i> What is it about</legend>
            <div>
              {TOPICS.map((t) => (
                <button type="button" key={t} className={t === topic ? "on" : ""} aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>
              ))}
            </div>
          </fieldset>
          <label className="c-field">
            <span><i>04</i> The message</span>
            <textarea name="message" rows={5} placeholder="What are you building, and where does it get hard?" aria-invalid={!!err.message} />
            {err.message && <em role="alert">{err.message}</em>}
          </label>
          <div className="c-send">
            <button type="submit" className="c-submit">Send message <i>↗</i></button>
            <p>{sent ? `Your mail app should open with the message ready. If nothing opens, write to ${cl.email}.` : "This opens your mail app with the message filled in. Nothing is stored on this site."}</p>
          </div>
        </form>
      </main>

      <footer className="c-end">
        <div className="c-theme" role="group" aria-label="Theme">
          <span>Appearance</span>
          <button type="button" className={theme === "light" ? "on" : ""} aria-pressed={theme === "light"} onClick={() => setTheme("light")}>Light</button>
          <button type="button" className={theme === "dark" ? "on" : ""} aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}>Dark</button>
        </div>
        <p className="c-credit">
          Music: {MUSIC_CREDIT.text}.{MUSIC_CREDIT.licenceUrl ? <> Licensed under <a href={MUSIC_CREDIT.licenceUrl} target="_blank" rel="noreferrer">{MUSIC_CREDIT.licence}</a>.</> : MUSIC_CREDIT.licence ? <> {MUSIC_CREDIT.licence}.</> : null}
        </p>
      </footer>
    </div>
  );
}
