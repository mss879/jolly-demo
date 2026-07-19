"use client";

import { useRef, useEffect } from "react";
import { Renderer, Program, Mesh, Triangle, Vec2 } from "ogl";

const vertex = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uMouse;

  // Ashima 2D simplex noise
  vec3 mod289(vec3 x){return x - floor(x*(1.0/289.0))*289.0;}
  vec2 mod289(vec2 x){return x - floor(x*(1.0/289.0))*289.0;}
  vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);
    vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m; m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
  float fbm(vec2 p){
    float v = 0.0; float a = 0.5;
    for(int i=0;i<5;i++){ v += a*snoise(p); p*=2.0; a*=0.5; }
    return v*0.5+0.5;
  }
  float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5453); }

  void main(){
    vec2 p = vUv;
    p.x *= uRes.x/uRes.y;
    vec2 m = (uMouse - 0.5) * 0.18;
    p += m;
    float t = uTime * 0.06;

    float n1 = fbm(p*1.35 + vec2(t, t*0.7));
    float n2 = fbm(p*2.3 - vec2(t*0.6, t*0.9) + n1*0.7);
    float n3 = fbm(p*0.8 + vec2(-t*0.4, t*0.5));

    vec3 cream = vec3(0.965,0.929,0.870);
    vec3 gold  = vec3(0.706,0.560,0.318);
    vec3 plum  = vec3(0.243,0.114,0.325);
    vec3 wine  = vec3(0.431,0.231,0.341);

    vec3 col = mix(cream, gold, smoothstep(0.25,0.85,n1));
    col = mix(col, plum, smoothstep(0.52,0.98,n2)*0.9);
    col = mix(col, wine, smoothstep(0.55,1.0,n3)*0.35);

    // soft diagonal sheen + gentle top light
    col += 0.035 * (1.0 - vUv.y);
    col += 0.02 * smoothstep(0.0,1.0,n1) * vec3(1.0,0.95,0.85);

    // fine grain
    col -= (hash(vUv*uRes + t) - 0.5) * 0.025;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function LiquidHero({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        alpha: true,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
    } catch {
      return; // WebGL unavailable — CSS fallback background shows through
    }
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uRes: { value: new Vec2(1, 1) },
        uMouse: { value: new Vec2(0.5, 0.4) },
      },
    });
    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      program.uniforms.uRes.value.set(w, h);
    };
    resize();
    window.addEventListener("resize", resize);

    const target = new Vec2(0.5, 0.4);
    const onMove = (e: PointerEvent) => {
      const r = container.getBoundingClientRect();
      target.set((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    };
    container.addEventListener("pointermove", onMove);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      program.uniforms.uTime.value = reduced ? 8 : (now - start) * 0.001;
      const mu = program.uniforms.uMouse.value as Vec2;
      mu.x += (target.x - mu.x) * 0.04;
      mu.y += (target.y - mu.y) * 0.04;
      renderer.render({ scene: mesh });
      if (!reduced) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    if (reduced) renderer.render({ scene: mesh });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", onMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{ position: "absolute", inset: 0, background: "#efe7d7" }}
      aria-hidden="true"
    />
  );
}
