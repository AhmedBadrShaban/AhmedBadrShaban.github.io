"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, CustomEase);

CustomEase.create("rasas", "M0,0 C0.22,1 0.36,1 1,1");
CustomEase.create("dive", "M0,0 C0.7,0 0.3,1 1,1");
CustomEase.create("wipe", "M0,0 C0.65,0 0.2,1 1,1");

const E = { out: "rasas", dive: "dive", wipe: "wipe" };

type Ctx = { triggers: ScrollTrigger[]; kills: (() => void)[] };

/* Wrap every word in its own inline-block span so type can be staggered
   without touching layout. Skips <br> so line breaks survive. */
function words(el: Element | null): HTMLElement[] {
  if (!el) return [];
  const out: HTMLElement[] = [];
  const walk = (node: Node) => {
    if (node.nodeType === 3) {
      const parts = (node.textContent || "").split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((p) => {
        if (!p) return;
        if (/^\s+$/.test(p)) {
          frag.appendChild(document.createTextNode(" "));
          return;
        }
        const w = document.createElement("span");
        w.className = "wd";
        w.textContent = p;
        frag.appendChild(w);
        out.push(w);
      });
      node.parentNode?.replaceChild(frag, node);
    } else if (node.nodeType === 1) {
      if ((node as Element).tagName === "BR") return;
      Array.from(node.childNodes).forEach(walk);
    }
  };
  Array.from(el.childNodes).forEach(walk);
  return out;
}

export function initScenes(root: HTMLElement) {
  const ctx: Ctx = { triggers: [], kills: [] };
  const q = <T extends HTMLElement>(s: string) => root.querySelector<T>(s);
  const qa = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.matchMedia("(max-width: 900px)").matches;
  const pinOk = !reduced && !small;

  /* ---------------- smooth scroll ---------------- */
  const lenis = new Lenis({
    duration: 1.05,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
  });
  lenis.on("scroll", ScrollTrigger.update);
  lenis.on("scroll", (l: { scroll: number; direction: number }) => {
    const away = l.direction === 1 && l.scroll > 140;
    document.documentElement.classList.toggle("nav-away", away);
  });
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
  (window as unknown as { __st?: typeof ScrollTrigger }).__st = ScrollTrigger;
  ctx.kills.push(() => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  });

  /* ---------------- cursor ---------------- */
  const cursor = q("#cursor");
  if (cursor) {
    const dot = cursor.querySelector<HTMLElement>(".c-dot");
    const ring = cursor.querySelector<HTMLElement>(".c-ring");
    const label = cursor.querySelector<HTMLElement>(".c-label");
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.32, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.32, ease: "power3.out" });
    /* the ring follows the pointer, but it steps aside when the pointer rests,
       so it never parks itself on a line of copy */
    let idle = 0;
    const live = () => {
      cursor.classList.add("is-live");
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        if (!cursor.classList.contains("is-active")) cursor.classList.remove("is-live");
      }, 1100);
    };
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      if (dot) gsap.set(dot, { x: 0, y: 0 });
      live();
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement)?.closest?.("[data-cursor]");
      if (t) {
        cursor.classList.add("is-active");
        cursor.classList.add("is-live");
        if (label) label.textContent = t.getAttribute("data-cursor") || "";
      } else {
        cursor.classList.remove("is-active");
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    ctx.kills.push(() => {
      window.clearTimeout(idle);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    });
  }

  /* ---------------- magnetic buttons ---------------- */
  const magnetics = qa(".magnetic");
  magnetics.forEach((btn) => {
    const strength = 0.28;
    const setX = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
    const setY = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      setX((e.clientX - (r.left + r.width / 2)) * strength);
      setY((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const out = () => {
      setX(0);
      setY(0);
    };
    btn.addEventListener("pointermove", move);
    btn.addEventListener("pointerleave", out);
    ctx.kills.push(() => {
      btn.removeEventListener("pointermove", move);
      btn.removeEventListener("pointerleave", out);
    });
  });

  /* ---------------- helpers ---------------- */
  const veil = (stage: HTMLElement, color: "dark" | "paper" | "orange") => {
    const v = document.createElement("div");
    v.className = `veil veil-${color}`;
    stage.appendChild(v);
    return v;
  };

  const pin = (sec: HTMLElement, stage: HTMLElement, end: string | (() => string)) =>
    ScrollTrigger.create({
      trigger: sec,
      start: "top top",
      end,
      pin: stage,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    });

  /* ---------------- 00 hero ---------------- */
  const hero = q(".hero");
  const heroStage = q(".hero-stage");
  const heroTitle = q(".hero-title");
  const heroChars = words(heroTitle);
  if (hero && heroStage && pinOk) {
    const sun = q("#sun");
    const portrait = q("#portrait");
    const note = q(".hero-note");
    const copy = q(".hero-copy");
    const art = q(".hero-art");
    const sub = q(".hero-sub");
    const acts = q(".hero-actions");
    const eyebrow = heroStage.querySelector(".eyebrow");
    const cue = q(".scroll-cue");
    const arcText = q(".arc-text");

    gsap.set(heroChars, { yPercent: 70, opacity: 0 });
    gsap.set([eyebrow, sub, acts, cue], { opacity: 0, y: 26 });

    const intro = gsap.timeline({ delay: 0.15 });
    intro
      .to(eyebrow, { opacity: 1, y: 0, duration: 0.9, ease: E.out })
      .to(heroChars, { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.03, ease: E.dive }, 0.05)
      .to(sub, { opacity: 1, y: 0, duration: 0.9, ease: E.out }, 0.5)
      .to(acts, { opacity: 1, y: 0, duration: 0.9, ease: E.out }, 0.62)
      .to(cue, { opacity: 1, y: 0, duration: 0.8, ease: E.out }, 0.9);
    ctx.kills.push(() => intro.kill());

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero, start: "top top", end: "+=190%", pin: heroStage, pinSpacing: true,
        anticipatePin: 1, scrub: 0.6, invalidateOnRefresh: true,
        // the load-in intro and the scroll timeline write the same properties. Once the
        // scroll owns the stage the intro has to stop, or it keeps forcing the opening
        // block back to full opacity on top of the second hero's copy.
        onUpdate: (self) => {
          if (self.progress > 0.001 && intro.progress() < 1) intro.progress(1).kill();
        },
      },
    });
    // the opening block is fully gone by 0.55; the second hero's copy does not start
    // until 0.72, so the two are never on screen together
    tl.to([eyebrow, sub, acts, cue], { opacity: 0, y: -40, duration: 0.42, ease: "power2.in" }, 0)
      .to(heroChars, { yPercent: -70, opacity: 0, duration: 0.42, stagger: 0.005, ease: "power2.in" }, 0)
      // one tween on the whole block, so the opening hero is invisible by 0.62 whatever
      // any individual element is doing
      .to(copy, { opacity: 0, duration: 0.12, ease: "power1.in" }, 0.5)
      .to(arcText, { opacity: 0, duration: 0.3 }, 0)
      .to(sun, { scale: 1.06, duration: 0.75, ease: E.dive }, 0.25)
      .to(art, { rotate: 0, duration: 1 }, 0.18)
      .fromTo(portrait, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }, 0.45)
      .fromTo(note, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.72)
      // the photo is the subject: it arrives with the scroll and leaves with it, in the last
      // stretch of the pin, so the settled moment keeps its full portrait
      .to(portrait, { opacity: 0, scale: 1.04, duration: 0.2, ease: "power2.in" }, 1.3)
      .to({}, { duration: 0.0 });

    // mouse parallax on the art layer
    const px = gsap.quickTo(art, "xPercent", { duration: 0.9, ease: "power3.out" });

    // anything in the header that ends up over the disc takes ink, so orange-on-orange never happens
    const navEls = qa(".nav a, .sound, .theme");
    if (sun && navEls.length) {
      const inkOverDisc = () => {
        const r = sun.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const rad = r.width / 2;
        for (const el of navEls) {
          const b = el.getBoundingClientRect();
          const inside =
            b.width > 0 && Math.hypot(b.left + b.width / 2 - cx, b.top + b.height / 2 - cy) < rad - 2;
          el.classList.toggle("on-disc", inside);
        }
      };
      inkOverDisc();
      gsap.ticker.add(inkOverDisc);
    }
    const py = gsap.quickTo(art, "yPercent", { duration: 0.9, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      px(nx * -2.4);
      py(ny * -1.8);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    ctx.kills.push(() => window.removeEventListener("pointermove", onMove));
  }

  /* ---------------- 01 cover (orange field) ---------------- */
  const cover = q(".cover");
  const coverStage = q(".cover-stage");
  if (cover && coverStage && pinOk) {
    const title = q(".cover-title");
    const cols = qa(".cover-col");
    const eyebrow = coverStage.querySelector(".eyebrow");
    const disc = q("#coverDisc");
    const chars = words(title);

    gsap.set(chars, { yPercent: 80, opacity: 0 });
    gsap.set([eyebrow, ...cols], { opacity: 0, y: 42 });

    const v = veil(coverStage, "dark");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cover, start: "top top", end: "+=200%", pin: coverStage, pinSpacing: true,
        anticipatePin: 1, scrub: 0.6, invalidateOnRefresh: true,
      },
    });
    // content arrives in real time as the chapter enters, so it is never absent
    gsap.timeline({ scrollTrigger: { trigger: cover, start: "top 88%", once: true } })
      .to(eyebrow, { opacity: 1, y: 0, duration: 0.7, ease: E.out }, 0)
      .to(chars, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.05, ease: E.dive }, 0.05)
      .to(cols, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: E.out }, 0.35);
    tl.to(disc, { rotate: 90, scale: 1.25, duration: 1, ease: "none" }, 0)
      .to(v, { clipPath: "ellipse(150% 122% at 50% 100%)", duration: 0.22, ease: "none" }, 0.78);
  }

  /* ---------------- 02 approach (dark) ---------------- */
  const approach = q(".approach");
  const approachStage = q(".approach-stage");
  if (approach && approachStage && pinOk) {
    const quote = q(".approach-quote");
    const lines = qa(".approach-quote .line > span");
    const foot = q(".approach-foot");
    const eyebrow = approachStage.querySelector(".eyebrow");
    gsap.set([eyebrow, foot], { opacity: 0, y: 30 });
    gsap.set(lines, { yPercent: 110 });

    const v = veil(approachStage, "paper");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: approach, start: "top top", end: "+=180%", pin: approachStage, pinSpacing: true,
        anticipatePin: 1, scrub: 0.6, invalidateOnRefresh: true,
      },
    });
    gsap.timeline({ scrollTrigger: { trigger: approach, start: "top 88%", once: true } })
      .to(eyebrow, { opacity: 1, y: 0, duration: 0.7, ease: E.out }, 0)
      .to(lines, { yPercent: 0, duration: 1, stagger: 0.1, ease: E.dive }, 0.05)
      .to(foot, { opacity: 1, y: 0, duration: 0.8, ease: E.out }, 0.7);
    tl.to(v, { clipPath: "ellipse(150% 122% at 50% 100%)", duration: 0.22, ease: "none" }, 0.78);
  }

  /* ---------------- 03 philosophy ---------------- */
  const phil = q(".philosophy");
  const philStage = q(".phil-stage");
  if (phil && philStage && pinOk) {
    const steps = qa(".phil-step");
    const num = q("#philNum");
    const ticks = qa("#philTicks i");
    const ring = q("#philRing");
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: phil,
        start: "top top",
        end: "+=260%",
        pin: philStage,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const i = Math.min(steps.length - 1, Math.floor(self.progress * steps.length * 0.999));
          steps.forEach((st, k) => {
            st.classList.toggle("is-active", k === i);
            st.classList.toggle("is-past", k < i);
          });
          ticks.forEach((t, k) => t.classList.toggle("is-on", k <= i));
          if (num && num.textContent !== String(i + 1)) {
            num.textContent = String(i + 1);
            gsap.fromTo(num, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: E.out });
          }
          philStage.setAttribute("data-step", String(i + 1));
        },
      },
    });
    const pTitle = words(q(".phil-title"));
    if (pTitle.length) {
      gsap.set(pTitle, { yPercent: 60, opacity: 0 });
      gsap.to(pTitle, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: E.dive,
        scrollTrigger: { trigger: phil, start: "top 88%", once: true } });
    }
    if (ring) tl.to(ring, { rotate: 240, scale: 1.15, duration: 1, ease: "none" }, 0);
  }

  /* ---------------- 04 work (horizontal) ---------------- */
  const work = q(".work");
  const workStage = q(".work-stage");
  const track = q("#workTrack");
  if (work && workStage && track && pinOk) {
    const cards = qa(".card");
    const idx = q("#workIndex");
    const fill = q("#workFill");
    const dist = () => Math.max(0, cards[cards.length - 1].offsetLeft - cards[0].offsetLeft);
    const prev = q<HTMLButtonElement>("#workPrev");
    const next = q<HTMLButtonElement>("#workNext");
    const setIdx = (i: number) => {
      if (idx) idx.textContent = String(i + 1).padStart(2, "0");
      if (prev) prev.disabled = i <= 0;
      if (next) next.disabled = i >= cards.length - 1;
    };
    setIdx(0);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: work,
        start: "top top",
        end: () => `+=${dist()}`,
        pin: workStage,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (fill) gsap.set(fill, { scaleX: self.progress });
          setIdx(Math.round(self.progress * (cards.length - 1)));
        },
      },
    });
    const st = () => tl.scrollTrigger!;
    const yFor = (i: number) => {
      const t = st();
      return t.start + (t.end - t.start) * (i / Math.max(1, cards.length - 1));
    };
    const cur = () => Math.round(st().progress * (cards.length - 1));
    const goTo = (i: number, dur = 1) => {
      const k = Math.max(0, Math.min(cards.length - 1, i));
      lenis.scrollTo(yFor(k), { duration: dur });
    };
    if (prev) prev.onclick = () => goTo(cur() - 1);
    if (next) next.onclick = () => goTo(cur() + 1);
    const gallery = q("#workGallery");
    if (gallery) {
      gallery.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); goTo(cur() - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); goTo(cur() + 1); }
      });
      // drag: the hand moves the same scroll position the wheel and buttons use
      let down = false, moved = false, sx = 0, sy0 = 0, lx = 0, lt = 0, vx = 0;
      gallery.addEventListener("pointerdown", (e: PointerEvent) => {
        if ((e.target as HTMLElement).closest("button") || e.button !== 0) return;
        down = true; moved = false; sx = e.clientX; lx = e.clientX; lt = performance.now(); vx = 0;
        sy0 = window.scrollY;
      });
      window.addEventListener("pointermove", (e: PointerEvent) => {
        if (!down) return;
        const dx = e.clientX - sx;
        if (!moved && Math.abs(dx) > 5) { moved = true; gallery.classList.add("is-drag"); }
        if (!moved) return;
        const t = st();
        const ratio = (t.end - t.start) / Math.max(1, dist());
        const y = Math.max(t.start, Math.min(t.end, sy0 - dx * ratio));
        lenis.scrollTo(y, { immediate: true, force: true });
        ScrollTrigger.update();
        const now = performance.now();
        vx = (e.clientX - lx) / Math.max(1, now - lt);
        lx = e.clientX; lt = now;
      });
      const end = () => {
        if (!down) return;
        down = false;
        gallery.classList.remove("is-drag");
        if (!moved) return;
        const t = st();
        const per = (t.end - t.start) / Math.max(1, cards.length - 1);
        const projected = (window.scrollY - vx * 220 * ((t.end - t.start) / Math.max(1, dist()))) ;
        goTo(Math.round((projected - t.start) / per), 0.8);
      };
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
      gallery.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    }
    tl.to(track, { x: () => -dist(), ease: "none", duration: 1 }, 0);
    cards.forEach((card, i) => {
      const art = card.querySelector(".card-art");
      void i;
    });
  }

  /* ---------------- mobile motion language (no pinning) ----------------
     Below 900px every pinned desktop scene is switched off, so phones get
     their own scroll language: sticky stages, scrub parallax, type rises.
     Transform and opacity only, so it stays cheap on a phone. */
  if (!reduced && small) {
    const coverEl = q(".cover");
    const approachEl = q(".approach");
    const philEl = q(".philosophy");
    const closingEl = q(".closing");

    // hero: title rises on load, art drifts and scales as the stage holds
    if (hero && heroStage) {
      const art = q(".hero-art");
      const cue = q(".scroll-cue");
      if (heroChars.length) {
        gsap.set(heroChars, { yPercent: 80, opacity: 0 });
        gsap.to(heroChars, {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.045,
          ease: E.dive,
          delay: 0.2,
        });
      }
      if (art) {
        gsap.to(art, {
          yPercent: -16,
          scale: 1.1,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.5, invalidateOnRefresh: true },
        });
      }
      if (cue) {
        gsap.to(cue, {
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "35% top", scrub: 0.4 },
        });
      }
    }

    // cover: the big line rises word by word while the disc turns
    const coverTitle = q(".cover-title");
    if (coverTitle) {
      const w = words(coverTitle);
      gsap.fromTo(
        w,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.06,
          ease: E.dive,
          scrollTrigger: { trigger: coverTitle, start: "top 92%", end: "top 45%", scrub: 0.5 },
        },
      );
    }
    const disc = q("#coverDisc");
    if (disc && coverEl) {
      gsap.to(disc, {
        rotate: 90,
        ease: "none",
        scrollTrigger: { trigger: coverEl, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    }
    qa(".cover-col").forEach((col, i) => {
      gsap.fromTo(
        col,
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: i * 0.07,
          ease: E.out,
          scrollTrigger: { trigger: col, start: "top 94%", once: true },
        },
      );
    });

    // approach: the quote reads in word by word over the drifting field
    const quote = q(".approach-quote");
    if (quote && approachEl) {
      const w = words(quote);
      gsap.fromTo(
        w,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.5,
          ease: "none",
          scrollTrigger: { trigger: approachEl, start: "top 65%", end: "bottom 65%", scrub: 0.4 },
        },
      );
    }
    const field = q(".approach-field");
    if (field && approachEl) {
      gsap.fromTo(
        field,
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: approachEl, start: "top bottom", end: "bottom top", scrub: 0.6 },
        },
      );
    }

    // philosophy: every step rises as it enters, ring turns with the page
    qa(".phil-step").forEach((step) => {
      gsap.fromTo(
        step,
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: E.out,
          scrollTrigger: { trigger: step, start: "top 92%", once: true },
        },
      );
    });
    const ring = q("#philRing");
    if (ring && philEl) {
      gsap.to(ring, {
        rotate: 60,
        transformOrigin: "50% 50%",
        ease: "none",
        scrollTrigger: { trigger: philEl, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    }

    // work: keep the native snap scroller, drive prev/next + index from it
    {
      const trackEl = q("#workTrack");
      const cs = qa(".card");
      const prev = q<HTMLButtonElement>("#workPrev");
      const next = q<HTMLButtonElement>("#workNext");
      const idx = q("#workIndex");
      const fill = q("#workFill");
      if (trackEl && cs.length) {
        const cur = () => {
          const step = cs.length > 1 ? cs[1].offsetLeft - cs[0].offsetLeft : 1;
          return Math.max(0, Math.min(cs.length - 1, Math.round(trackEl.scrollLeft / step)));
        };
        const sync = () => {
          const i = cur();
          if (idx) idx.textContent = String(i + 1).padStart(2, "0");
          if (prev) prev.disabled = i <= 0;
          if (next) next.disabled = i >= cs.length - 1;
          if (fill) gsap.set(fill, { scaleX: (i + 1) / cs.length });
        };
        const to = (dir: number) => {
          const i = Math.max(0, Math.min(cs.length - 1, cur() + dir));
          trackEl.scrollTo({ left: cs[i].offsetLeft - cs[0].offsetLeft, behavior: "smooth" });
        };
        if (prev) prev.onclick = () => to(-1);
        if (next) next.onclick = () => to(1);
        trackEl.addEventListener("scroll", sync, { passive: true });
        sync();
      }
    }
    qa(".card").forEach((card, i) => {
      const art = card.querySelector(".card-art");
      gsap.fromTo(
        card,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: E.out,
          scrollTrigger: { trigger: card, start: "top 96%", once: true },
        },
      );
      if (art && window.innerWidth > 900) {
        gsap.fromTo(
          art,
          { yPercent: i % 2 ? -5 : 5, scale: 1.12 },
          {
            yPercent: i % 2 ? 5 : -5,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      }
    });

    // closing: the plate drifts against the scroll
    if (closingEl) {
      const veilEl = closingEl.querySelector(".veil");
      if (veilEl) {
        gsap.fromTo(
          veilEl,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: closingEl, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      }
    }
  }

  /* ---------------- 05 statement ---------------- */
  const statement = q("#statementText");
  if (statement && !reduced) {
    const words = (statement.textContent || "").trim().split(/\s+/);
    statement.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(" ");
    const spans = qa("#statementText .w");
    gsap.set(spans, { opacity: 0.14 });
    gsap.to(spans, {
      opacity: 1,
      stagger: 0.5,
      ease: "none",
      scrollTrigger: { trigger: statement, start: "top 78%", end: "bottom 50%", scrub: 0.4 },
    });
    const parts = qa(".statement-parts li");
    if (parts.length) {
      gsap.set(parts, { y: 28, opacity: 0 });
      gsap.to(parts, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: E.out,
        scrollTrigger: { trigger: ".statement-parts", start: "top 92%", once: true } });
    }
  }

  /* ---------------- reveals + counters ---------------- */
  qa("[data-reveal]").forEach((el) => {
    gsap.set(el, { y: 46, opacity: 0 });
    gsap.to(el, {
      y: 0,
      opacity: 1,
      duration: 1.05,
      ease: E.out,
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });

  /* skills: hairlines draw, cards rise in a stagger, toolkit lines settle */
  const skillCards = qa(".skill");
  if (skillCards.length && !reduced) {
    const lines = qa(".skill-line");
    const heads = skillCards.map((c) => c.querySelector("h3"));
    const bits = skillCards.map((c) => [c.querySelector("span"), c.querySelector("p")]).flat();
    gsap.set(lines, { scaleX: 0 });
    gsap.set(heads, { yPercent: 110 });
    gsap.set(bits, { y: 18, opacity: 0 });
    skillCards.forEach((c) => { const h = c.querySelector("h3"); if (h) (h as HTMLElement).style.overflow = "hidden"; });
    const stl = gsap.timeline({ scrollTrigger: { trigger: ".skill-grid", start: "top 82%", once: true } });
    stl.to(lines, { scaleX: 1, duration: 1.1, stagger: 0.14, ease: E.dive }, 0);
    stl.to(heads, { yPercent: 0, duration: 0.9, stagger: 0.14, ease: E.out }, 0.15);
    stl.to(bits, { y: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: E.out }, 0.28);
  }

  /* facts: lines draw left to right, labels rise, numbers count or wipe in */
  const factEls = qa(".fact");
  if (factEls.length && !reduced) {
    const flines = qa(".fact-line");
    const flabels = qa(".fact-label");
    const fsupport = factEls.map((f) => f.querySelector("span"));
    gsap.set(flines, { scaleX: 0 });
    gsap.set(flabels, { y: 14, opacity: 0 });
    gsap.set(fsupport, { y: 12, opacity: 0 });
    const ftl = gsap.timeline({ scrollTrigger: { trigger: ".fact-grid", start: "top 85%", once: true } });
    ftl.to(flines, { scaleX: 1, duration: 1, stagger: 0.14, ease: E.dive }, 0);
    ftl.to(flabels, { y: 0, opacity: 1, duration: 0.7, stagger: 0.14, ease: E.out }, 0.1);
    factEls.forEach((f, i) => {
      const num = f.querySelector("strong");
      const b = f.querySelector("strong b");
      if (!num || !b) return;
      const at = 0.2 + i * 0.14;
      const target = num.getAttribute("data-count");
      if (target) {
        const o = { v: 0 };
        b.textContent = "0";
        ftl.to(o, { v: Number(target), duration: 1.3, ease: "power2.out",
          onUpdate: () => { b.textContent = String(Math.round(o.v)); } }, at);
      } else {
        gsap.set(b, { yPercent: 105, clipPath: "inset(0 100% 0 0)" });
        ftl.to(b, { yPercent: 0, clipPath: "inset(0 0% 0 0)", duration: 1.0, ease: E.dive }, at);
      }
    });
    ftl.to(fsupport, { y: 0, opacity: 1, duration: 0.7, stagger: 0.14, ease: E.out }, 0.5);
  }

  /* ---------------- section heads ---------------- */
  qa(".section-head h2, .closing-title").forEach((el) => {
    const w = words(el);
    if (!w.length) return;
    gsap.set(w, { yPercent: 60, opacity: 0 });
    gsap.to(w, {
      yPercent: 0,
      opacity: 1,
      duration: 0.95,
      stagger: 0.028,
      ease: E.dive,
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  });

  /* ---------------- chapter state ---------------- */
  const chapters = qa("[data-chapter]");
  const railNum = q("#railNum");
  const railSub = q("#railSub");
  const railFill = q("#railFill");
  chapters.forEach((sec) => {
    ctx.triggers.push(
      ScrollTrigger.create({
        trigger: sec,
        start: "top 55%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (!self.isActive) return;
          if (railNum) railNum.textContent = sec.dataset.chapter || "00";
          if (railSub && sec.dataset.rail) railSub.textContent = sec.dataset.rail;
          document.documentElement.classList.toggle("rail-off", sec.classList.contains("closing") || sec.classList.contains("work"));
          document.documentElement.classList.toggle("dark-on", sec.classList.contains("dark"));
          document.documentElement.classList.toggle("fab-on", sec.dataset.chapter !== "00" && !sec.classList.contains("closing"));
          document.documentElement.classList.toggle("fab-bar", sec.dataset.chapter !== "00");
          document.documentElement.dataset.bg = sec.dataset.bg || "paper";
        },
      }),
    );
  });
  ctx.triggers.push(
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (railFill) gsap.set(railFill, { scaleY: self.progress });
      },
    }),
  );

  // chapter state is created last so it measures the real, post-pin layout
  requestAnimationFrame(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());

  return () => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
    ctx.kills.forEach((k) => k());
  };
}
