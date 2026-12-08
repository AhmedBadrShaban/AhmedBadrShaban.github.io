"use client";

import { useEffect, useRef } from "react";
import { site } from "./content";
import { initScenes } from "./scenes";
import { mountArt } from "./art";
import Study from "./studies";
import Link from "next/link";
import { SoundControl, useSound } from "./sound";
import { ThemeControl } from "./theme";

export default function Portfolio() {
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

  const h = site.hero;
  const c = site.cover;
  const a = site.approach;
  const p = site.philosophy;
  const w = site.work;
  const st = site.statement;
  const ex = site.experience;
  const sk = site.skills;
  const fa = site.facts;
  const cl = site.closing;

  return (
    <div ref={root}>
      <div className="grain" aria-hidden="true" />
      <div className="cursor" id="cursor" aria-hidden="true">
        <span className="c-ring" />
        <span className="c-dot" />
        <span className="c-label" />
      </div>

      <header className="topbar">
        <a className="mark" href="#top" aria-label="Ahmed Badr Shaaban, back to top">
          AB<span>.</span>
        </a>
        <nav className="nav" aria-label="Main">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
          <Link className="nav-cta" href="/contact" onClick={start}>
            {site.navCta.label} <i>↗</i>
          </Link>
        </nav>
        <SoundControl />
        <ThemeControl />
      </header>

      <Link className="fab" href="/contact" onClick={start} aria-label="Contact Ahmed">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
          <path d="m4 7.5 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Contact</span>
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
                    {i === h.lines.length - 1 ? <em>.</em> : null}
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
                  <img src="/portrait.webp" alt="" width="900" height="900" decoding="async" />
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

            <div className="work-gallery" id="workGallery" tabIndex={0} role="region" aria-label="Selected work gallery. Use left and right arrow keys, drag, or the arrow buttons.">
              <button type="button" id="workPrev" className="nav-btn nav-prev" aria-label="Previous project" disabled>
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" id="workNext" className="nav-btn nav-next" aria-label="Next project">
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
          <ol className="statement-parts" aria-label="The parts that never make it into a screenshot">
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
                    aria-label={`${row.place} on LinkedIn, opens in a new tab`}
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
                  <b>{fact.value}</b>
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
              <a className="ghost-link" href={cl.whatsapp} target="_blank" rel="noopener noreferrer" data-cursor="Open">
                WhatsApp <i>↗</i>
              </a>
            </div>
            <div className="closing-links">
              <a href={cl.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href={cl.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href={`tel:${cl.phone}`}>{cl.phoneLabel}</a>
            </div>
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
