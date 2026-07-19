"use client";

import {
  useRef,
  useEffect,
  type ReactNode,
  type ElementType,
  type CSSProperties,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Fade / slide-up on scroll into view ------------------------------- */
export function Reveal({
  children,
  as: Tag = "div",
  y = 30,
  delay = 0,
  duration = 0.9,
  className,
  style,
}: {
  children: ReactNode;
  as?: ElementType;
  y?: number;
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }
    gsap.set(el, { opacity: 0, y });
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.to(el, { opacity: 1, y: 0, duration, delay, ease: "power3.out" }),
    });
    return () => st.kill();
  }, [y, delay, duration]);
  return (
    <Tag ref={ref} className={className} style={{ opacity: 0, ...style }}>
      {children}
    </Tag>
  );
}

/* Word-by-word masked reveal for headings --------------------------- */
export function AnimatedHeading({
  text,
  as: Tag = "h2",
  className,
  style,
  delay = 0,
  stagger = 0.055,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const inner = el.querySelectorAll<HTMLElement>(".w-in");
    if (reduced()) {
      gsap.set(inner, { yPercent: 0, opacity: 1 });
      return;
    }
    gsap.set(inner, { yPercent: 55, opacity: 0 });
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.to(inner, {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger,
          delay,
        }),
    });
    return () => st.kill();
  }, [text, delay, stagger]);
  return (
    <Tag ref={ref} className={className} style={style}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          style={{ display: "inline-block" }}
        >
          <span className="w-in" style={{ display: "inline-block" }}>
            {word}
            {i < text.split(" ").length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/* Scroll parallax on inner element ---------------------------------- */
export function Parallax({
  children,
  speed = 12,
  className,
  style,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const anim = gsap.fromTo(
      el,
      { yPercent: -speed },
      {
        yPercent: speed,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, [speed]);
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/* Magnetic hover ---------------------------------------------------- */
export function Magnetic({
  children,
  strength = 0.4,
  className,
  style,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      gsap.to(el, { x: x * strength, y: y * strength, duration: 0.5, ease: "power3.out" });
    };
    const leave = () =>
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" });
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [strength]);
  return (
    <span ref={ref} className={className} style={{ display: "inline-block", ...style }}>
      {children}
    </span>
  );
}

/* Pinned horizontal scroll ------------------------------------------ */
export function HorizontalScroll({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    if (reduced() || window.innerWidth < 940) return;
    const amount = () => Math.max(0, i.scrollWidth - o.clientWidth);
    const anim = gsap.to(i, {
      x: () => -amount(),
      ease: "none",
      scrollTrigger: {
        trigger: o,
        start: "top top",
        end: () => "+=" + amount(),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });
    const id = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(id);
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);
  return (
    <div ref={outer} className={className} style={{ overflow: "hidden" }}>
      <div ref={inner} className="hrail-inner">
        {children}
      </div>
    </div>
  );
}

/* Refresh ScrollTrigger once images have loaded --------------------- */
export function useScrollRefresh(dep: unknown) {
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(id);
  }, [dep]);
}
