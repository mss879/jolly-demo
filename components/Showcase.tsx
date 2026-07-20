"use client";

import { useState } from "react";
import { Atelier } from "./designs/Atelier";
import { Boutique } from "./designs/Boutique";
import { Sala } from "./designs/Sala";
import { Footer } from "./Footer";

const tabs = [
  { id: "atelier", num: "01", name: "Option 1", sub: "Editorial · image hero" },
  { id: "boutique", num: "02", name: "Option 2", sub: "Shop · slider hero" },
  { id: "sala", num: "03", name: "Option 3", sub: "Immersive · WebGL" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function Showcase() {
  const [active, setActive] = useState<TabId>("atelier");

  return (
    <>
      <header className="shell">
        <div className="shell-inner">
          <a className="brand" href="#top">
            <span className="brand-mark">J</span>
            <span className="brand-text">
              <span className="brand-name">Jolly&rsquo;s</span>
              <span className="brand-sub">Creamery</span>
            </span>
          </a>

          <nav className="switcher" aria-label="Choose a design direction">
            {tabs.map((t) => (
              <button
                key={t.id}
                className="tab"
                data-active={active === t.id}
                aria-pressed={active === t.id}
                onClick={() => setActive(t.id)}
              >
                <span className="tab-num">{t.num}</span>
                <span className="tab-name">{t.name}</span>
                <span className="tab-sub">{t.sub}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="demo-note">
          <b>Demo</b> — three design directions for Jolly&rsquo;s Creamery. Tap a
          tab to compare.
        </div>
      </header>

      <main id="top">
        {active === "atelier" && <Atelier key="atelier" />}
        {active === "boutique" && <Boutique key="boutique" />}
        {active === "sala" && <Sala key="sala" />}
      </main>

      <Footer />
    </>
  );
}
