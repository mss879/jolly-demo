"use client";

import { Media } from "../Media";
import { Reveal, AnimatedHeading, Parallax, Magnetic, useScrollRefresh } from "../anim";
import { flavours, approach, boutiques, testimonials } from "@/lib/content";

const features: [string, string, string][] = [
  ["I", "Bespoke styling", "A cream-and-brass cart dressed to match the palette and mood of your celebration."],
  ["II", "Live hand-scooping", "Our scoopers serve each guest by hand — an unhurried, theatrical moment."],
  ["III", "Island & classic flavours", "From Jaffna Mango to French Vanilla, plus dairy-free sorbets for all."],
];

export function Atelier() {
  useScrollRefresh("atelier");
  return (
    <div className="skin theme-atelier">
      {/* 1 — HERO (full-bleed static image) */}
      <section className="hero-full">
        <div className="hero-media">
          <Media src="/images/hero-wide.jpg" alt="An elegant coupe of gelato on a marble table" sizes="100vw" priority />
        </div>
        <div className="hero-veil" />
        <div className="hero-inner">
          <div className="wrap stack-lg">
            <Reveal as="span" className="eyebrow" y={16}>
              Jolly&rsquo;s on Wheels &middot; Colombo
            </Reveal>
            <Reveal as="h1" className="display d-xl hero-title" y={26} delay={0.08} style={{ maxWidth: "16ch" }}>
              An elegant scoop, made to be <span className="serif-italic" style={{ color: "#e7c9a2" }}>remembered.</span>
            </Reveal>
            <Reveal as="p" className="lede" y={20} delay={0.18}>
              A live artisanal ice-cream station, styled to grace weddings, soirées and celebrations across the island.
            </Reveal>
            <Reveal className="actions" y={20} delay={0.26}>
              <Magnetic><a className="btn" href="#enquire">Enquire for your event</a></Magnetic>
              <Magnetic><a className="btn btn-light" href="#flavours">View our flavours</a></Magnetic>
            </Reveal>
          </div>
        </div>
        <div className="scroll-cue">Scroll<span /></div>
      </section>

      {/* 2 — MANIFESTO */}
      <section className="section">
        <div className="wrap">
          <div className="split split-7-5" style={{ alignItems: "flex-start" }}>
            <Reveal as="span" className="eyebrow">The house of Jolly&rsquo;s</Reveal>
            <div>
              <AnimatedHeading
                as="p"
                className="manifesto"
                text="We make ice cream the slow way — real fruit, Ceylon spice, small batches — and bring it, beautifully, to your table."
              />
              <Reveal className="body" y={20} delay={0.2} style={{ marginTop: 28, maxWidth: "38ch" }}>
                No powders, no shortcuts, no artificial anything. Just quiet, considered luxury — the kind of scoop you remember.
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3 — THE EXPERIENCE */}
      <section className="section" style={{ background: "var(--surface)" }}>
        <div className="wrap">
          <div className="split">
            <Reveal className="par-frame ar-45 order-first-mobile" y={40}>
              <Parallax className="par-inner" speed={9}>
                <Media src="/images/serve.jpg" alt="Gelato served by hand at a garden celebration" sizes="(max-width:940px) 100vw, 45vw" />
              </Parallax>
            </Reveal>
            <div className="stack-lg">
              <Reveal as="span" className="eyebrow">The Experience</Reveal>
              <AnimatedHeading as="h2" className="display d-lg" text="A living centrepiece for your celebration." />
              <Reveal as="p" className="body" y={18} style={{ maxWidth: "42ch" }}>
                Jolly&rsquo;s on Wheels arrives as a beautifully appointed station — marble, brass and soft florals — and stays as the warm heart of the room.
              </Reveal>
              <Reveal className="features" y={24}>
                {features.map(([n, t, d]) => (
                  <div className="feature" key={n}>
                    <div className="feature-num">{n}</div>
                    <h4>{t}</h4>
                    <p>{d}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4 — FLAVOURS */}
      <section className="section" id="flavours">
        <div className="wrap">
          <div className="split" style={{ alignItems: "start" }}>
            <div className="stack-lg" style={{ position: "sticky", top: 110 }}>
              <Reveal as="span" className="eyebrow">The Selection</Reveal>
              <AnimatedHeading as="h2" className="display d-lg" text="Four-and-twenty flavours, quietly extraordinary." />
              <Reveal as="p" className="body" y={18} style={{ maxWidth: "38ch" }}>
                Churned from real fruit, single-origin cocoa and Ceylon spice. Dairy-free sorbets throughout.
              </Reveal>
              <Reveal className="par-frame ar-32" y={30}>
                <Parallax className="par-inner" speed={7}>
                  <Media src="/images/ingredients.jpg" alt="Natural gelato ingredients" sizes="(max-width:940px) 100vw, 40vw" />
                </Parallax>
              </Reveal>
            </div>
            <Reveal className="flavours" y={26}>
              {flavours.map((f) => (
                <div className="flavour" key={f.name}>
                  <span className="flavour-name">{f.name}</span>
                  <span className="flavour-desc">{f.desc}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5 — OUR APPROACH */}
      <section className="section" style={{ background: "var(--surface)" }}>
        <div className="wrap stack-lg">
          <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto" }}>
            <Reveal as="span" className="eyebrow center" style={{ justifyContent: "center" }}>Our Approach</Reveal>
            <AnimatedHeading as="h2" className="display d-lg" text="Made with intention, from the fruit up." style={{ marginTop: 14 }} />
          </div>
          <Reveal className="approach" y={26} style={{ marginTop: 20 }}>
            {approach.map((a) => (
              <div className="appro" key={a.n}>
                <span className="n">{a.n}</span>
                <h4>{a.h}</h4>
                <p>{a.p}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 6 — QUOTE BAND */}
      <section className="section quote-band">
        <div className="wrap">
          <Reveal as="blockquote" className="bigquote" y={26}>
            &ldquo;{testimonials[0].quote}&rdquo;
          </Reveal>
          <Reveal className="quote-attr" y={16} delay={0.15}>{testimonials[0].by}</Reveal>
        </div>
      </section>

      {/* 7 — LOCATIONS / ENQUIRE */}
      <section className="section" id="enquire">
        <div className="wrap" style={{ textAlign: "center" }}>
          <Reveal as="span" className="eyebrow center" style={{ justifyContent: "center" }}>Now Serving</Reveal>
          <Reveal className="locations" y={22} style={{ justifyContent: "center", margin: "26px 0 40px" }}>
            {boutiques.map((b) => (
              <span className="loc" key={b}>{b}</span>
            ))}
          </Reveal>
          <AnimatedHeading as="h2" className="display d-lg" text="Bring Jolly's to your next occasion." style={{ maxWidth: "18ch", margin: "0 auto 30px" }} />
          <div className="actions" style={{ justifyContent: "center" }}>
            <Magnetic><a className="btn" href="#">Enquire for your event</a></Magnetic>
            <Magnetic><a className="btn btn-ghost" href="#">Download the menu</a></Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}
