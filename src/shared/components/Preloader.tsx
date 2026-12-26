"use client";

import { useEffect, useRef, useState } from "react";

import { createGlQuad } from "@/shared/lib/glQuad";
import { signature as script } from "@/shared/lib/signatureFont";

const NAME = "Dzikri Alan";
const WRITE_MS = 1700;
const SPLASH_MS = 1500;

// Play once per visit; coming back from a case study should not replay it.
let played = false;

/** Seconds page content should wait so it arrives as the water breaks apart. */
export const introDelay = () => (played ? 0 : (WRITE_MS + 200) / 1000);

// uInk holds the signature mask (white on black). Writing reveals it left to
// right; splashing sends a ripple from the last stroke that breaks the sheet.
const fragment = `
  uniform sampler2D uInk;
  uniform float uWrite, uSplash, uAspect, uX0, uX1, uTime;
  uniform vec2 uStart;
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.-2.*f);
    float a = fract(sin(dot(i, vec2(12.9898,78.233)))*43758.5453);
    float b = fract(sin(dot(i+vec2(1,0), vec2(12.9898,78.233)))*43758.5453);
    float c = fract(sin(dot(i+vec2(0,1), vec2(12.9898,78.233)))*43758.5453);
    float d = fract(sin(dot(i+vec2(1,1), vec2(12.9898,78.233)))*43758.5453);
    return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
  }
  void main() {
    vec2 q = (vUv - uStart) * vec2(uAspect, 1.);
    float dist = length(q);
    float front = uSplash * (uAspect + 0.6);
    float wave = sin((dist - front) * 34.) * exp(-abs(dist - front) * 7.) * step(0.001, uSplash);
    vec2 uv = vUv + normalize(q + 1e-4) * wave * 0.045;

    // Slight upward slant so the pen front does not look like a straight wipe.
    float pen = uWrite * 1.15 - 0.05;
    float position = (uv.x - uX0) / (uX1 - uX0) - (uv.y - 0.5) * 0.08;
    float written = 1. - smoothstep(pen - 0.02, pen, position);
    float ink = texture2D(uInk, uv).r * written * step(0.001, uWrite);

    // Deep water: slow caustic light over a near-black emerald.
    vec2 w = uv * vec2(uAspect, 1.) * 3.;
    float flow = noise(w + vec2(noise(w + uTime * 0.35), noise(w - uTime * 0.25)) * 2.2);
    vec3 lime = vec3(0.941, 0.851, 0.839);
    vec3 color = mix(vec3(0.07, 0.07, 0.072), vec3(0.23, 0.16, 0.19), flow * flow);
    color += lime * pow(flow, 6.) * 0.18;
    color *= 1. - 0.6 * length(vUv - 0.5);

    // Glow around the ink, then the ink itself, brightest where the pen is.
    float halo = 0.;
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.785;
      halo += texture2D(uInk, uv + vec2(cos(a) / uAspect, sin(a)) * 0.012).r;
    }
    color += lime * halo / 8. * written * step(0.001, uWrite) * 0.35;
    float nib = exp(-abs(position - pen) * 22.) * (1. - step(0.999, uWrite));
    color = mix(color, mix(vec3(1., 0.97, 0.96), lime, nib), ink);
    color += lime * wave * 0.5;

    float ragged = noise(vUv * vec2(uAspect, 1.) * 9.) * 0.45;
    float alpha = smoothstep(front - 0.06, front + 0.02, dist + ragged);
    // Bright rim on the breaking edge, so the dissolve reads against the dark page.
    float rim = (1. - smoothstep(0.0, 0.09, abs(dist + ragged - front))) * step(0.001, uSplash);
    color = mix(color, lime, rim * 0.9);
    alpha = mix(1., alpha, step(0.001, uSplash));
    gl_FragColor = vec4(color * alpha, alpha);
  }
`;

/** Signature in red on black, plus where it starts and ends (0..1) for the writing reveal. */
function drawMask(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  const size = Math.min(width * 0.17, height * 0.3);
  ctx.font = `700 ${size}px ${script.style.fontFamily}`;
  ctx.textBaseline = "middle";
  const textWidth = ctx.measureText(NAME).width;
  const x = (width - textWidth) / 2;

  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#f00";
  ctx.fillText(NAME, x, height / 2);

  // Underline flourish, the last thing the pen draws.
  ctx.strokeStyle = "#f00";
  ctx.lineWidth = size * 0.035;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + textWidth * 0.04, height / 2 + size * 0.62);
  ctx.quadraticCurveTo(x + textWidth * 0.55, height / 2 + size * 0.34, x + textWidth, height / 2 + size * 0.46);
  ctx.stroke();

  return { canvas, from: x / width, to: (x + textWidth) / width };
}

export default function Preloader() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);

  // Hold the page on the hero while loading: no user scroll, no restored position.
  useEffect(() => {
    if (done || played) return;
    const root = document.documentElement;
    const forget = () => (history.scrollRestoration = "manual");
    forget();
    // A leftover #section would make the browser or router jump there.
    if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    window.scrollTo(0, 0);
    root.style.overflow = "hidden";
    root.style.scrollbarGutter = "stable";

    return () => {
      // The user could not scroll meanwhile, so any offset now came from a hash jump.
      window.scrollTo({ top: 0, behavior: "instant" });
      root.style.overflow = "";
      root.style.scrollbarGutter = "";
      history.scrollRestoration = "auto";
    };
  }, [done]);

  // Reloading later must also start at the top; scrollRestoration is read on the next load.
  useEffect(() => {
    const forget = () => (history.scrollRestoration = "manual");
    window.addEventListener("pagehide", forget);
    return () => window.removeEventListener("pagehide", forget);
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (played || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }

    let frame = 0;
    let cancelled = false;

    // The fallback face in the family list can reject (no local Arial), so swallow it.
    document.fonts.load(`700 80px ${script.style.fontFamily}`, NAME).catch(() => []).then(() => {
      if (cancelled) return;
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const quad = createGlQuad(canvas, fragment);
      if (!quad) return setDone(true);

      const mask = drawMask(canvas.width, canvas.height);
      quad.texture("uInk", 0, mask.canvas);
      quad.set("uAspect", canvas.width / canvas.height);
      quad.set("uStart", mask.to, 0.5);
      quad.set("uX0", mask.from);
      quad.set("uX1", mask.to);

      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const write = Math.min(elapsed / WRITE_MS, 1);
        const splash = Math.max(0, (elapsed - WRITE_MS - 200) / SPLASH_MS);
        quad.set("uWrite", write * write * (3 - 2 * write));
        quad.set("uSplash", Math.min(splash, 1));
        quad.set("uTime", elapsed / 1000);
        quad.draw();
        // The canvas now paints the green itself, so drop the CSS placeholder.
        canvas.parentElement!.style.background = "transparent";
        if (splash < 1) frame = requestAnimationFrame(tick);
        else {
          played = true;
          setDone(true);
        }
      };
      frame = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, []);

  if (done) return null;

  return (
    <div aria-hidden="true" className="preloader">
      <canvas ref={ref} className="size-full" />
    </div>
  );
}
