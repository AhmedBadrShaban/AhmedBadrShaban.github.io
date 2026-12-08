"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { SiteCopy } from "./content";
import { MUSIC_CREDIT, SoundControl } from "./sound";

export type ContactStrings = {
  eyebrow: string;
  h1a: string;
  h1b: string;
  backToPortfolio: string;
  backLink: string;
  labelEmail: string;
  labelWhatsapp: string;
  labelBasedIn: string;
  labelElsewhere: string;
  f1: string;
  f2: string;
  f3: string;
  f4: string;
  phName: string;
  phEmail: string;
  phMessage: string;
  errName: string;
  errEmail: string;
  errMessage: string;
  topics: string[];
  submit: string;
  sentNote: string;
  idleNote: string;
  themeGroup: string;
  themeLabel: string;
  themeLight: string;
  themeDark: string;
  credit: string;
  creditLicensed: string;
};

export const enContact: ContactStrings = {
  eyebrow: "Contact",
  h1a: "Let’s make the next thing",
  h1b: "work beautifully",
  backToPortfolio: "Back to the portfolio",
  backLink: "← Back to portfolio",
  labelEmail: "Email",
  labelWhatsapp: "WhatsApp",
  labelBasedIn: "Based in",
  labelElsewhere: "Elsewhere",
  f1: "Your name",
  f2: "Your email",
  f3: "What is it about",
  f4: "The message",
  phName: "Jane Doe",
  phEmail: "jane@company.com",
  phMessage: "What are you building, and where does it get hard?",
  errName: "Tell me who you are.",
  errEmail: "I need a valid email to reply to.",
  errMessage: "A sentence or two is enough.",
  topics: ["A new product", "Redesign or rebuild", "Angular team help", "A full-time role", "Something else"],
  submit: "Send message",
  sentNote: "Your mail app should open with the message ready. If nothing opens, write to {email}.",
  idleNote: "This opens your mail app with the message filled in. Nothing is stored on this site.",
  themeGroup: "Theme",
  themeLabel: "Appearance",
  themeLight: "Light",
  themeDark: "Dark",
  credit: "Music:",
  creditLicensed: "Licensed under",
};

type Props = {
  copy: SiteCopy["closing"];
  t: ContactStrings;
  homeHref?: string;
  altHref?: string;
  altLabel?: string;
  altShort?: string;
  altLang?: string;
};

export default function ContactForm({
  copy,
  t,
  homeHref = "/",
  altHref,
  altLabel,
  altShort,
  altLang,
}: Props) {
  const cl = copy;
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [topic, setTopic] = useState(t.topics[0]);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ab-theme");
      if (saved === "dark" || saved === "light") setTheme(saved);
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
    if (!name) errors.name = t.errName;
    if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = t.errEmail;
    if (message.length < 10) errors.message = t.errMessage;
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
        <Link className="mark" href={homeHref} aria-label={t.backToPortfolio}>
          AB<span>.</span>
        </Link>
        <Link className="c-back" href={homeHref}>{t.backLink}</Link>
        {altHref ? (
          <Link className="lang" href={altHref} hrefLang={altLang} lang={altLang} aria-label={altLabel}>
            <span className="lang-full">{altLabel}</span>
            <span className="lang-short" aria-hidden="true">{altShort}</span>
          </Link>
        ) : null}
        <SoundControl />
      </header>

      <main className="c-main">
        <section className="c-lead">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>
            {t.h1a}<br />{t.h1b}<em>.</em>
          </h1>
          <ul className="c-links">
            <li><span>{t.labelEmail}</span><a className="c-val" dir="ltr" href={`mailto:${cl.email}`}>{cl.email}</a></li>
            <li><span>{t.labelWhatsapp}</span><a className="c-val" dir="ltr" href={cl.whatsapp} target="_blank" rel="noreferrer">{cl.phoneLabel}</a></li>
            <li><span>{t.labelBasedIn}</span><b>{cl.location}</b></li>
            <li><span>{t.labelElsewhere}</span><div className="c-else"><a href={cl.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={cl.github} target="_blank" rel="noreferrer">GitHub</a></div></li>
          </ul>
        </section>

        <form className="c-form" onSubmit={submit} noValidate>
          <label className="c-field">
            <span><i>01</i> {t.f1}</span>
            <input name="name" autoComplete="name" placeholder={t.phName} aria-invalid={!!err.name} />
            {err.name && <em role="alert">{err.name}</em>}
          </label>
          <label className="c-field">
            <span><i>02</i> {t.f2}</span>
            <input name="email" type="email" autoComplete="email" placeholder={t.phEmail} aria-invalid={!!err.email} />
            {err.email && <em role="alert">{err.email}</em>}
          </label>
          <fieldset className="c-field c-topics">
            <legend><i>03</i> {t.f3}</legend>
            <div>
              {t.topics.map((item) => (
                <button type="button" key={item} className={item === topic ? "on" : ""} aria-pressed={item === topic} onClick={() => setTopic(item)}>{item}</button>
              ))}
            </div>
          </fieldset>
          <label className="c-field">
            <span><i>04</i> {t.f4}</span>
            <textarea name="message" rows={5} placeholder={t.phMessage} aria-invalid={!!err.message} />
            {err.message && <em role="alert">{err.message}</em>}
          </label>
          <div className="c-send">
            <button type="submit" className="c-submit">{t.submit} <i>↗</i></button>
            <p>{sent ? t.sentNote.replace("{email}", cl.email) : t.idleNote}</p>
          </div>
        </form>
      </main>

      <footer className="c-end">
        <div className="c-theme" role="group" aria-label={t.themeGroup}>
          <span>{t.themeLabel}</span>
          <button type="button" className={theme === "light" ? "on" : ""} aria-pressed={theme === "light"} onClick={() => setTheme("light")}>{t.themeLight}</button>
          <button type="button" className={theme === "dark" ? "on" : ""} aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}>{t.themeDark}</button>
        </div>
        <p className="c-credit">
          {t.credit} {MUSIC_CREDIT.text}.{MUSIC_CREDIT.licenceUrl ? <> {t.creditLicensed} <a href={MUSIC_CREDIT.licenceUrl} target="_blank" rel="noreferrer">{MUSIC_CREDIT.licence}</a>.</> : MUSIC_CREDIT.licence ? <> {MUSIC_CREDIT.licence}.</> : null}
        </p>
      </footer>
    </div>
  );
}
