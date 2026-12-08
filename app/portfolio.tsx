"use client";

import { useEffect, useRef } from "react";
import { site, type SiteCopy } from "./content";
import { initScenes } from "./scenes";
import { mountArt } from "./art";
import Study from "./studies";
import Link from "next/link";
import { SoundControl, useSound } from "./sound";
import { ThemeControl } from "./theme";

type Labels = {
  backToTop: string;
  nav: string;
  contact: string;
  gallery: string;
  prev: string;
  next: string;
  parts: string;
  linkedinTpl: string;
  contactShort: string;
};

const enLabels: Labels = {
  backToTop: "Ahmed Badr Shaaban, back to top",
  nav: "Main",
  contact: "Contact Ahmed",
  gallery: "Selected work gallery. Use left and right arrow keys, drag, or the arrow buttons.",
  prev: "Previous project",
  next: "Next project",
  parts: "The parts that never make it into a screenshot",
  linkedinTpl: "{place} on LinkedIn, opens in a new tab",
  contactShort: "Contact",
};

type Props = {
  copy?: SiteCopy;
  labels?: Labels;
  contactHref?: string;
  altHref?: string;
  altLabel?: string;
  altShort?: string;
  altLang?: string;
};

export default function Portfolio({
  copy = site,
  labels = enLabels,
  contactHref = "/contact",
  altHref = "/ar/",
  altLabel = "العربية",
  altShort = "ع",
  altLang = "ar",
}: Props = {}) {
  const root = useRef<HTMLDivElement>(null);
  const { start } = useSound();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const disposeArt = mountArt(el);
    const disposeScenes = initScenes(el);
    return () => {
      disposeScenes();
      disposeArt();
    };
  }, []);

  const h = copy.hero;
  const c = copy.cover;
  const a = copy.approach;
  const p = copy.philosophy;
  const w = copy.work;
  const st = copy.statement;
  const ex = copy.experience;
  const sk = copy.skills;
  const fa = copy.facts;
  const cl = copy.closing;

  return (
    <div ref={root}>
      <div className="grain" aria-hidden="true" />
      <div className="cursor" id="cursor" aria-hidden="true">
        <span className="c-ring" />
        <span className="c-dot" />
        <span className="c-label" />
      </div>

      <header className="topbar">
        <a className="mark" href="#top" aria-label={labels.backToTop}>
          AB<span>.</span>
        </a>
        <nav className="nav" aria-label={labels.nav}>
          {copy.nav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
          <Link className="nav-cta" href={contactHref} onClick={start}>
            {copy.navCta.label} <i>↗</i>
          </Link>
        </nav>
        <Link className="lang" href={altHref} hrefLang={altLang} lang={altLang} onClick={start} aria-label={altLabel}>
          <span className="lang-full">{altLabel}</span>
          <span className="lang-short" aria-hidden="true">{altShort}</span>
        </Link>
        <SoundControl />
        <ThemeControl />
      </header>

      <Link className="fab" href={contactHref} onClick={start} aria-label={labels.contact} title={labels.contact}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
          <path d="m4 7.5 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>{labels.contactShort}</span>
      </Link>

      <aside className="rail" aria-hidden="true">
        <span className="rail-num" id="railNum">00</span>
        <span className="rail-sub" id="railSub">Intro</span>
        <span className="rail-track"><i id="railFill" /></span>
        <span className="rail-word">Scroll</span>
      </aside>

      <main id="top">
        <section className="hero" data-chapter="00" data-bg="paper" data-rail="Intro">
          <div className="hero-stage">
            <div className="hero-copy">
              <p className="eyebrow">{h.eyebrow}</p>
              <h1 className="hero-title">
                {h.lines.map((line, i) => (
                  <span className="line" key={line}>
                    {line}
                    {i === h.lines.length - 1 ? <em>.</em> : " "}
                  </span>
                ))}
              </h1>
              <p className="hero-sub">{h.sub}</p>
              <div className="hero-actions">
                <a className="magnetic" href={h.primary.href} data-cursor="View work">
                  <span>{h.primary.label}</span><i>↗</i>
                </a>
                <a className="ghost-link" href={h.secondary.href} download data-cursor="PDF">
                  {h.secondary.label} <i>↓</i>
                </a>
              </div>
            </div>

            <div className="hero-art" aria-hidden="true">
              <canvas className="hero-field" data-art="hero" />
            </div>

            <div className="hero-note">
              <p className="note-eyebrow">{h.eyebrow}</p>
              <h2 className="note-title">
                <span>{h.focus.lines[0]}</span>
                <span>{h.focus.lines[1]}</span>
              </h2>
              <p className="note-line">{h.note}</p>
            </div>

            <div className="hero-figure" aria-hidden="true">
              <div className="ring ring-a" />
              <div className="ring ring-b" />
              <div className="sun" id="sun">
                <div className="portrait" id="portrait">
                  <img src="/portrait.webp" alt="Portrait of Ahmed Badr Shaaban" width="900" height="900" decoding="async" />
                </div>
              </div>
            </div>

            <svg className="arc-text" viewBox="0 0 1400 280" aria-hidden="true">
              <defs>
                <path id="arcPath" d="M-120,250 Q700,80 1520,250" />
              </defs>
              <text>
                <textPath href="#arcPath" startOffset="0">{h.arc}</textPath>
              </text>
            </svg>

            <span className="scroll-cue" aria-hidden="true"><i /></span>
          </div>
        </section>

        <section className="cover" data-chapter="01" data-bg="orange" data-rail="Cover">
          <div className="cover-stage">
            <div className="cover-disc" id="coverDisc" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="cover-inner">
              <p className="eyebrow">{c.eyebrow}</p>
              <h2 className="cover-title">
                <span className="line">{c.title[0]}</span>
                <span className="line">{c.title[1]}</span>
              </h2>
              <div className="cover-grid">
                {c.columns.map((col) => (
                  <div className="cover-col" key={col.n}>
                    <span>{col.n}</span><h3>{col.title}</h3><p>{col.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="approach dark" data-chapter="02" data-bg="dark" data-rail="Approach">
          <div className="approach-stage">
            <canvas className="approach-field" data-art="approach" aria-hidden="true" />
            <p className="eyebrow">{a.eyebrow}</p>
            <blockquote className="approach-quote">
              {a.lines.map((line) => (
                <span className="line" key={line}><span>{line}</span></span>
              ))}
            </blockquote>
            <div className="approach-foot">
              <span className="mono">/ 02</span>
              <p>{a.foot}</p>
            </div>
          </div>
        </section>

        <section className="philosophy" data-chapter="03" data-bg="paper" data-rail="Philosophy">
          <div className="phil-stage">
            <svg className="phil-ring" id="philRing" viewBox="0 0 600 600" aria-hidden="true">
              <circle cx="300" cy="300" r="290" />
              <circle cx="300" cy="300" r="232" strokeDasharray="2 10" />
              <circle cx="300" cy="300" r="168" strokeDasharray="34 16" />
            </svg>
            <p className="eyebrow">{p.eyebrow}</p>
            <h2 className="phil-title">
              {p.title[0]}<br />{p.title[1]}
            </h2>
            <div className="phil-body">
              <div className="phil-count"><small>Step</small><span id="philNum">1</span><i>of {p.steps.length}</i></div>
              <ol className="phil-steps" id="philSteps">
                {p.steps.map((step, i) => (
                  <li className={`phil-step${i === 0 ? " is-active" : ""}`} key={step.title}>
                    <span className="ps-n">0{i + 1}</span>
                    <div className="ps-body">
                      <h3>{step.title}</h3>
                      <div className="ps-p"><p>{step.text}</p></div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="phil-ticks" id="philTicks">
                {p.steps.map((step, i) => (
                  <i className={i === 0 ? "is-on" : ""} key={step.title} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="work" id="work" data-chapter="04" data-bg="paper" data-rail="Selected work">
          <div className="work-stage">
            <div className="work-head">
              <div>
                <p className="eyebrow">{w.eyebrow}</p>
                <h2>{w.title}<em>.</em></h2>
              </div>
              <p className="work-aside">{w.aside}</p>
            </div>

            <div className="work-gallery" id="workGallery" tabIndex={0} role="region" aria-label={labels.gallery}>
              <button type="button" id="workPrev" className="nav-btn nav-prev" aria-label={labels.prev} disabled>
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" id="workNext" className="nav-btn nav-next" aria-label={labels.next}>
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            <div className="work-track" id="workTrack">
              {w.projects.map((project, i) => (
                <article className="card" key={project.title}>
                  <div className="card-art">
                    <Study kind={project.art} />
                  </div>
                  <div className="card-body">
                    <span className="study-tag">Interface study 0{i + 1}</span>
                    <div className="card-meta"><span>{project.kind}</span><span>{project.when}</span></div>
                    <h3>{project.title}</h3>
                    <p>{project.text}</p>
                    <ul className="tags">
                      {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            </div>

            <div className="work-foot">
              <span className="work-count"><small>Project</small> <strong id="workIndex">01</strong> <i>/ 0{w.projects.length}</i></span>
              <div className="work-bar"><i id="workFill" /></div>
            </div>
          </div>
        </section>

        <section className="statement" data-chapter="05" data-bg="paper" data-rail="Statement">
          <p className="eyebrow">{st.eyebrow}</p>
          <p className="statement-text" id="statementText">{st.text}</p>
          <ol className="statement-parts" aria-label={labels.parts}>
            {["State", "Loading", "Errors", "Empty cases", "Keyboard paths", "The 99th row"].map((t, i) => (
              <li key={t}><span>0{i + 1}</span>{t}</li>
            ))}
          </ol>
        </section>

        <section className="experience" id="experience" data-chapter="06" data-bg="paper" data-rail="Experience">
          <div className="section-head">
            <p className="eyebrow">{ex.eyebrow}</p>
            <h2>{ex.title[0]}<br />{ex.title[1]}<em>.</em></h2>
          </div>
          <div className="rows">
            {ex.rows.map((row) => (
              <article className="row" data-reveal key={row.title}>
                <span className="row-date">{row.date}</span>
                <div className="row-main"><h3>{row.title}</h3><p>{row.text}</p></div>
                {row.href ? (
                  <a
                    className="row-place row-place-link"
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={labels.linkedinTpl.replace("{place}", row.place)}
                  >
                    {row.place}
                    <i aria-hidden="true">↗</i>
                  </a>
                ) : (
                  <span className="row-place">{row.place}</span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="skills" id="skills" data-chapter="07" data-bg="orange" data-rail="Skills">
          <div className="section-head">
            <p className="eyebrow">{sk.eyebrow}</p>
            <h2>{sk.title[0]}<br />{sk.title[1]}<em>.</em></h2>
          </div>
          <div className="skill-grid">
            {sk.items.map((item, i) => (
              <article className="skill" key={item.title}>
                <i className="skill-line" aria-hidden="true" />
                <span>0{i + 1} / 0{sk.items.length}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="facts" data-chapter="08" data-bg="orange" data-rail="Facts">
          <p className="eyebrow">{fa.eyebrow}</p>
          <div className="fact-grid">
            {fa.items.map((fact) => (
              <div className="fact" key={fact.label}>
                <i className="fact-line" aria-hidden="true" />
                <em className="fact-label">{fact.label}</em>
                <strong {...("count" in fact && fact.count ? { "data-count": fact.count } : {})}>
                  <b dir={/^[\x20-\x7E]+$/.test(fact.value) ? "ltr" : undefined}>{fact.value}</b>
                </strong>
                <span>{fact.text}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="closing dark" id="contact" data-chapter="09" data-bg="dark" data-rail="Contact">
          <div className="closing-inner">
            <p className="eyebrow">{cl.eyebrow}</p>
            <h2 className="closing-title">
              {cl.title[0]}<br />{cl.title[1]}<em>.</em>
            </h2>
            <div className="closing-actions">
              <a className="magnetic light" href={`mailto:${cl.email}`} data-cursor="Write">
                <span>Email Ahmed</span><i>↗</i>
              </a>
            </div>
            <ul className="closing-links">
              <li>
                <a href={cl.github} target="_blank" rel="noopener noreferrer" data-cursor="Open">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a href={cl.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="Open">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a href={cl.whatsapp} target="_blank" rel="noopener noreferrer" data-cursor="Open">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a href={`tel:${cl.phone}`} data-cursor="Call">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
                  <span className="c-val" dir="ltr">{cl.phoneLabel}</span>
                </a>
              </li>
            </ul>
          </div>
          <footer className="footer-reveal" id="footerReveal">
            <div className="footer-inner">
              <div className="footer-word">{cl.name}<span>.</span></div>
              <div className="footer-meta">
                <span>{cl.location}</span>
                <span>{cl.role}</span>
                <span>© 2026 Ahmed Badr Shaaban</span>
              </div>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
