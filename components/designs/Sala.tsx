"use client";

import { useEffect, useRef } from "react";
import { Media } from "../Media";
import { LiquidHero } from "../webgl/LiquidHero";
import { Reveal, AnimatedHeading, Parallax, Magnetic, HorizontalScroll, useScrollRefresh } from "../anim";
import { salaBest, salaGallery, salaCategories, testimonials } from "@/lib/content";

export function Sala() {
  useScrollRefresh("sala");
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = cursor.current;
    if (!dot) return;
    if (window.matchMedia("(hover: none)").matches) return;
    let x = window.innerWidth / 2, y = window.innerHeight / 2, tx = x, ty = y;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const over = (e: Event) => {
      if ((e.target as HTMLElement).closest("a,button,[data-cursor]")) dot.classList.add("big");
    };
    const out = (e: Event) => {
      if ((e.target as HTMLElement).closest("a,button,[data-cursor]")) dot.classList.remove("big");
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    let raf = 0;
    const loop = () => {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
    };
  }, []);

  return (
    <div className="skin theme-sala">
      <div className="cursor-dot" ref={cursor} aria-hidden="true" />

      {/* 1 — WEBGL HERO */}
      <section className="webgl-hero">
        <LiquidHero className="webgl-canvas" />
        <div className="hero-grain" />
        <div className="hero-inner">
          <div className="wrap">
            <Reveal as="span" className="eyebrow center" y={16} style={{ justifyContent: "center" }}>
              Gelateria &middot; Colombo
            </Reveal>
            <AnimatedHeading
              as="h1"
              className="display d-xxl"
              text="Il gusto vero."
              style={{ margin: "18px 0 10px", textShadow: "0 2px 40px rgba(248,241,227,0.7)" }}
            />
            <Reveal as="p" className="hero-serif-it" y={18} delay={0.35}>
              — the true taste of gelato, made fresh each morning.
            </Reveal>
            <Reveal className="actions" y={18} delay={0.5} style={{ justifyContent: "center", marginTop: 30 }}>
              <Magnetic><a className="btn" href="#gusti">Discover the gelato</a></Magnetic>
            </Reveal>
          </div>
        </div>
        <div className="scroll-cue" style={{ color: "#5a3a4e" }}>Scroll<span style={{ background: "linear-gradient(#5a3a4e, transparent)" }} /></div>
      </section>

      {/* 2 — MACRO BEST SELLERS */}
      <section className="section" id="gusti">
        <div className="wrap-wide">
          <div className="shop-head">
            <div className="stack-md">
              <Reveal as="span" className="eyebrow">I nostri gusti</Reveal>
              <AnimatedHeading as="h2" className="display d-lg" text="Sixteen flavours, made by hand." />
            </div>
            <Reveal as="p" className="hero-serif-it" style={{ color: "var(--muted)" }}>
              slow-churned daily in Colombo
            </Reveal>
          </div>
          <Reveal className="macro-grid" y={30}>
            {salaBest.map((f) => (
              <div className="mcard" key={f.name} data-cursor>
                <div className="frame ar-45">
                  <Media src={f.img} alt={f.name} sizes="(max-width:940px) 100vw, 33vw" />
                </div>
                <div className="mcard-label">
                  <h4>{f.name}</h4>
                  <span>{f.it}</span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 3 — HORIZONTAL PINNED GALLERY */}
      <section aria-label="Gallery">
        <HorizontalScroll className="hrail">
          <div className="hrail-intro">
            <span className="eyebrow">La collezione</span>
            <h2 className="display d-lg" style={{ margin: "16px 0" }}>
              Every scoop, an <span className="serif-italic">invitation.</span>
            </h2>
            <p className="body">Drag or scroll to wander the gelateria →</p>
          </div>
          {salaGallery.map((g, i) => (
            <div className="hpanel" key={g.name}>
              <div className="frame ar-45">
                <Media src={g.img} alt={g.name} sizes="50vw" />
              </div>
              <div className="hpanel-cap">
                <h3>{g.name}</h3>
                <span className="idx">0{i + 1}</span>
              </div>
              <p>{g.it}</p>
            </div>
          ))}
        </HorizontalScroll>
      </section>

      {/* 4 — CATEGORY SHOWCASE */}
      <section className="section" style={{ background: "var(--surface)" }}>
        <div className="wrap">
          {salaCategories.map((c, i) => (
            <div className="catblock" key={c.cat}>
              <Reveal className="par-frame ar-32" y={40} style={i % 2 ? { order: 2 } : undefined}>
                <Parallax className="par-inner" speed={8}>
                  <Media src={c.img} alt={c.cat} sizes="(max-width:940px) 100vw, 50vw" />
                </Parallax>
              </Reveal>
              <div>
                <Reveal as="span" className="cat-idx">{c.idx}</Reveal>
                <Reveal as="div" className="eyebrow" y={16} style={{ marginTop: 10 }}>{c.cat}</Reveal>
                <AnimatedHeading as="h3" text={c.h} />
                <Reveal as="p" className="it" y={16}>{c.it}</Reveal>
                <Reveal as="p" className="body" y={16} style={{ maxWidth: "40ch" }}>{c.p}</Reveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5 — STORY */}
      <section className="section">
        <div className="wrap">
          <div className="split">
            <Reveal className="par-frame ar-45 order-first-mobile" y={40}>
              <Parallax className="par-inner" speed={9}>
                <Media src="/images/interior.jpg" alt="The Jolly's gelateria" sizes="(max-width:940px) 100vw, 50vw" />
              </Parallax>
            </Reveal>
            <div className="stack-lg">
              <Reveal as="span" className="eyebrow">La nostra storia</Reveal>
              <AnimatedHeading as="h2" className="display d-lg" text="Ceylon roots, Italian craft." />
              <Reveal as="p" className="body" y={18} style={{ maxWidth: "42ch" }}>
                We fold sun-ripened island fruit and single-origin cocoa into a slow-churned base — no powders,
                nothing you couldn&rsquo;t pronounce. A scoop should taste like the place it came from.
              </Reveal>
              <Reveal as="p" className="it" y={16} style={{ fontFamily: "var(--f-playfair)", fontStyle: "italic", fontSize: "1.5rem", color: "var(--accent)" }}>
                &ldquo;Il gelato è poesia che si scioglie.&rdquo;
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6 — STATEMENT */}
      <section className="section statement">
        <div className="wrap">
          <Reveal className="big" y={26}>
            Il gusto <span className="it">vero.</span>
          </Reveal>
          <Reveal className="quote-attr" y={16} delay={0.15} style={{ color: "#cdaadd" }}>
            {testimonials[2].by} — &ldquo;{testimonials[2].quote}&rdquo;
          </Reveal>
        </div>
      </section>

      {/* 7 — INSTAGRAM */}
      <section className="section-tight">
        <div className="wrap-wide">
          <div style={{ textAlign: "center", marginBottom: 26 }}>
            <Reveal as="span" className="eyebrow center" style={{ justifyContent: "center" }}>@jollyscreamery</Reveal>
          </div>
          <Reveal className="iggrid" y={22}>
            {salaGallery.slice(0, 4).map((g, i) => (
              <div className="ig frame ar-11" key={i} data-cursor>
                <Media src={g.img} alt="Jolly's on Instagram" sizes="(max-width:940px) 50vw, 25vw" />
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
