"use client";

import { useState, useEffect } from "react";
import { Media } from "../Media";
import { Reveal, AnimatedHeading, Magnetic, useScrollRefresh } from "../anim";
import { products, values, testimonials, boxFlavours } from "@/lib/content";

const slides = [
  {
    kicker: "New · Nationwide delivery",
    title: "Handcrafted pints, delivered to your door.",
    sub: "Small-batch ice cream and dairy-free sorbets, packed in dry ice and sent across the island.",
    cta: "Shop the collection",
    img: "/images/giftbox.jpg",
  },
  {
    kicker: "Events & gifting",
    title: "Made for the moments worth gathering for.",
    sub: "Gift boxes and live carts for weddings, parties and corporate days.",
    cta: "Explore gifting",
    img: "/images/serve.jpg",
  },
  {
    kicker: "Back for the season",
    title: "Jaffna Mango has returned.",
    sub: "Sun-ripened island fruit, whipped into a velvety dairy-free sorbet.",
    cta: "Shop the sorbets",
    img: "/images/macro-mango.jpg",
  },
];

export function Boutique() {
  useScrollRefresh("boutique");
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<string[]>(["Jaffna Mango", "Pistachio"]);

  useEffect(() => {
    const id = setTimeout(() => setActive((a) => (a + 1) % slides.length), 6000);
    return () => clearTimeout(id);
  }, [active]);

  const togglePick = (f: string) =>
    setPicked((p) =>
      p.includes(f) ? p.filter((x) => x !== f) : p.length < 4 ? [...p, f] : p
    );

  return (
    <div className="skin theme-boutique">
      {/* 1 — SLIDER HERO */}
      <section className="slider">
        {slides.map((s, i) => (
          <div className="slide" key={i} data-active={i === active}>
            <div className="slide-media">
              <Media src={s.img} alt={s.title} sizes="100vw" priority={i === 0} />
            </div>
            <div className="slide-veil" />
            <div className="slide-content">
              <div className="kicker">{s.kicker}</div>
              <h2 className="slide-title">{s.title}</h2>
              <p className="slide-sub">{s.sub}</p>
              <div className="slide-cta">
                <Magnetic><a className="btn" href="#shop">{s.cta}</a></Magnetic>
              </div>
            </div>
          </div>
        ))}

        <button className="slider-arrow prev" aria-label="Previous slide"
          onClick={() => setActive((a) => (a - 1 + slides.length) % slides.length)}>‹</button>
        <button className="slider-arrow next" aria-label="Next slide"
          onClick={() => setActive((a) => (a + 1) % slides.length)}>›</button>
        <div className="slider-nav">
          {slides.map((_, i) => (
            <button key={i} className="dot" data-active={i === active}
              aria-label={`Go to slide ${i + 1}`} onClick={() => setActive(i)}>
              <i />
            </button>
          ))}
        </div>
      </section>

      {/* 2 — VALUE MARQUEE */}
      <div className="valuebar">
        <div className="marquee">
          <div className="marquee-track">
            {["Small-batch", "100% natural ingredients", "Dry-ice delivery", "Island flavours",
              "Dairy-free sorbets", "Order by 10am for same-day dispatch"].map((t, i) => (
              <span className="marquee-item" key={i}>{t}</span>
            ))}
            {["Small-batch", "100% natural ingredients", "Dry-ice delivery", "Island flavours",
              "Dairy-free sorbets", "Order by 10am for same-day dispatch"].map((t, i) => (
              <span className="marquee-item" key={"b" + i}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* 3 — SHOP GRID */}
      <section className="section-tight" id="shop" style={{ background: "var(--surface)" }}>
        <div className="wrap">
          <div className="shop-head">
            <div className="stack-md">
              <Reveal as="span" className="eyebrow">The Pints</Reveal>
              <AnimatedHeading as="h2" className="display d-lg" text="Tried, loved & best-selling." />
            </div>
            <Reveal as="p" className="body" style={{ maxWidth: "32ch", margin: 0 }}>
              Scoop after scoop, these are our all-time favourites — now in take-home pints.
            </Reveal>
          </div>

          <Reveal className="shop-grid" y={30}>
            <div className="pcard featured">
              <div className="frame ar-45">
                <span className="tag">Gift set</span>
                <Media src="/images/giftbox.jpg" alt="Build your own box" sizes="(max-width:620px) 50vw, 25vw" />
              </div>
              <div className="pcard-body">
                <h4>Build Your Own Box</h4>
                <p className="pcard-note">Choose any 4 pints</p>
                <div className="pcard-foot">
                  <span className="price">From Rs 4,900</span>
                  <a className="add" href="#builder" style={{ borderColor: "#fff", color: "#fff" }}>Choose</a>
                </div>
              </div>
            </div>

            {products.map((p) => (
              <div className="pcard" key={p.name}>
                <div className="frame ar-45">
                  {p.tag && <span className="tag">{p.tag}</span>}
                  <Media src={p.img} alt={p.name} sizes="(max-width:620px) 50vw, 25vw" />
                </div>
                <div className="pcard-body">
                  <h4>{p.name}</h4>
                  <p className="pcard-note">{p.note}</p>
                  <div className="pcard-foot">
                    <span className="price">{p.price}</span>
                    <button className="add">+ Add</button>
                  </div>
                  <p className="pcard-rev"><span className="stars">{p.stars}</span> {p.reviews}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 4 — BUILD YOUR OWN BOX */}
      <section className="section" id="builder">
        <div className="wrap">
          <Reveal className="builder" y={30}>
            <div>
              <span className="eyebrow">Build your box</span>
              <h3 className="display d-md" style={{ margin: "14px 0 8px" }}>Four pints, your way.</h3>
              <p className="body" style={{ maxWidth: "36ch" }}>
                Mix any four flavours into a keepsake box. The perfect gift — or a very good week for yourself.
              </p>
              <div className="chips">
                {boxFlavours.map((f) => (
                  <button key={f} className="chip" data-on={picked.includes(f)} onClick={() => togglePick(f)}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="slots">
                {[0, 1, 2, 3].map((i) => (
                  <div className="slot" key={i} data-filled={!!picked[i]}>
                    {picked[i] || "Empty"}
                  </div>
                ))}
              </div>
              <div className="pcard-foot" style={{ borderTop: "1px solid var(--line)", paddingTop: 18 }}>
                <span className="price" style={{ fontSize: "1.3rem" }}>
                  {picked.length === 4 ? "Rs 4,900" : `Rs ${(picked.length * 1290).toLocaleString()}`}
                </span>
                <Magnetic>
                  <button className="btn btn-sm" disabled={picked.length < 4} style={{ opacity: picked.length < 4 ? 0.5 : 1 }}>
                    {picked.length < 4 ? `Pick ${4 - picked.length} more` : "Add box to cart"}
                  </button>
                </Magnetic>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5 — VALUE PROPS */}
      <section className="section-tight" style={{ background: "var(--surface)" }}>
        <div className="wrap">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <Reveal as="span" className="eyebrow center" style={{ justifyContent: "center" }}>Why Jolly&rsquo;s</Reveal>
            <AnimatedHeading as="h2" className="display d-md" text="Not your average scoop." style={{ marginTop: 12 }} />
          </div>
          <Reveal className="values" y={26}>
            {values.map((v) => (
              <div className="value" key={v.h}>
                <div className="value-ic">{v.ic}</div>
                <h4>{v.h}</h4>
                <p>{v.p}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 6 — REVIEWS */}
      <section className="section">
        <div className="wrap">
          <div className="shop-head">
            <div className="stack-md">
              <Reveal as="span" className="eyebrow">Loved by</Reveal>
              <AnimatedHeading as="h2" className="display d-lg" text="300+ happy scoopers." />
            </div>
            <Reveal className="rating" style={{ fontSize: 16 }}>
              <span className="stars" style={{ fontSize: 16 }}>★★★★★</span> Rated 4.9 / 5
            </Reveal>
          </div>
          <Reveal className="press" y={28}>
            {testimonials.map((t) => (
              <div className="presscard" key={t.by}>
                <span className="stars">{t.stars}</span>
                <p>&ldquo;{t.quote}&rdquo;</p>
                <div className="by">{t.by}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 7 — NEWSLETTER */}
      <section className="section-tight">
        <div className="wrap">
          <Reveal className="news" y={26}>
            <div className="stack-md">
              <span className="eyebrow">Sweeten the deal</span>
              <h3 className="display d-md" style={{ margin: 0 }}>Get 10% off your first box.</h3>
              <p className="body" style={{ margin: 0, maxWidth: "34ch" }}>
                Join the list for new flavours, seasonal drops and the occasional scoop of good news.
              </p>
            </div>
            <form className="news-form" onSubmit={(e) => e.preventDefault()} aria-label="Newsletter (demo)">
              <input type="email" placeholder="you@email.com" aria-label="Email" />
              <button className="btn" type="submit">Join</button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
