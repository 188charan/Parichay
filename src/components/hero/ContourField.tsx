"use client";

import { useEffect, useRef } from "react";

const VERT = `#version 300 es
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
out vec4 outColor;

uniform vec2  uRes;
uniform float uTime;
uniform vec2  uMouse;     // aspect-corrected, centred
uniform float uBump;      // mouse "hill" strength
uniform float uScroll;
uniform float uDensity;
uniform float uInkAlpha;
uniform vec3  uBg;
uniform vec3  uInk;
uniform vec3  uAccent;

vec3 permute(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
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
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 3; i++){ s += a * snoise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s;
}

float field(vec2 p){
  vec2 q = p;
  q.y += uScroll * 0.35;
  float t = uTime * 0.035;
  vec2 w = vec2(fbm(q * 0.7 + vec2(0.0, t)), fbm(q * 0.7 + vec2(5.2, 1.3 - t)));
  float h = fbm(q * 0.7 + w * 0.8 + vec2(t, 0.0));
  // pointer = a gentle hill the contours wrap around
  float d = length(p - uMouse);
  h += uBump * exp(-d * d * 3.2) * 0.9;
  return h * 0.5 + 0.5;
}

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float h = field(uv * 1.15);
  float lv = h * uDensity;

  float fw = fwidth(lv);
  float dl = abs(fract(lv - 0.5) - 0.5) / max(fw, 1e-4);
  float line = 1.0 - smoothstep(0.35, 1.35, dl);

  float lv5 = lv / 6.0;
  float fw5 = fwidth(lv5);
  float d5 = abs(fract(lv5 - 0.5) - 0.5) / max(fw5, 1e-4);
  float idx = 1.0 - smoothstep(0.5, 1.9, d5);

  // calm the lines where copy sits (left + bottom), keep them rich on the right
  float calm = mix(0.28, 1.0, smoothstep(-0.55, 0.2, uv.x));
  calm *= mix(0.55, 1.0, smoothstep(-0.45, 0.05, uv.y));

  vec3 col = mix(uBg, uBg * 0.955, smoothstep(0.35, 0.95, h));
  col = mix(col, uInk, line * uInkAlpha * calm);
  col = mix(col, uAccent, idx * 0.7 * calm);

  float v = smoothstep(1.3, 0.25, length(uv * vec2(0.8, 1.0)));
  col = mix(uBg, col, 0.6 + 0.4 * v);
  outColor = vec4(col, 1.0);
}`;

function hex(h: string): [number, number, number] {
  const n = parseInt(h.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/**
 * Living topographic map. A domain-warped noise field is rendered as contour
 * lines in a fragment shader; the pointer raises a "hill" the lines wrap
 * around, and the terrain drifts slowly with scroll. Pauses off-screen.
 */
export function ContourField({
  bg = "#f4eedf",
  ink = "#121a12",
  accent = "#ef4a1e",
  density = 12,
  inkAlpha = 0.16,
  className,
}: {
  bg?: string;
  ink?: string;
  accent?: string;
  density?: number;
  inkAlpha?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn(gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = U("uRes"), uTime = U("uTime"), uMouse = U("uMouse"), uBump = U("uBump"), uScroll = U("uScroll");
    gl.uniform1f(U("uDensity"), density);
    gl.uniform1f(U("uInkAlpha"), inkAlpha);
    gl.uniform3fv(U("uBg"), hex(bg));
    gl.uniform3fv(U("uInk"), hex(ink));
    gl.uniform3fv(U("uAccent"), hex(accent));

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      // keep the fragment workload bounded (~1.4M px) on big/hi-dpi screens
      const budget = Math.sqrt(1.4e6 / Math.max(1, r.width * r.height));
      const dpr = Math.max(0.8, Math.min(window.devicePixelRatio || 1, 1.5, budget));
      canvas.width = Math.max(2, Math.floor(r.width * dpr));
      canvas.height = Math.max(2, Math.floor(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // pointer state (in aspect-corrected centred space)
    let mx = 0.25, my = 0, tx = 0.25, ty = 0;
    let bump = 0.35, tBump = 0.35;
    let lastMove = 0;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const u = ((e.clientX - r.left) / r.width - 0.5) * (r.width / r.height);
      const v = -((e.clientY - r.top) / r.height - 0.5);
      tx = u * 1.35;
      ty = v * 1.35;
      tBump = 1;
      lastMove = performance.now();
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(canvas);

    let raf = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (now - lastMove > 1800) tBump = 0.3;
      mx += (tx - mx) * 0.08;
      my += (ty - my) * 0.08;
      bump += (tBump - bump) * 0.05;
      gl.uniform1f(uTime, reduced ? 4 : (now - t0) / 1000);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uBump, bump);
      gl.uniform1f(uScroll, window.scrollY / Math.max(1, window.innerHeight));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);
    if (reduced) {
      cancelAnimationFrame(raf);
      gl.uniform1f(uTime, 4);
      gl.uniform2f(uMouse, tx, ty);
      gl.uniform1f(uBump, 0.4);
      gl.uniform1f(uScroll, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [bg, ink, accent, density, inkAlpha]);

  return <canvas ref={ref} aria-hidden className={className} style={{ width: "100%", height: "100%", display: "block" }} />;
}
