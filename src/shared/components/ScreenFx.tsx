"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

import { addDrop, readDrops, rippleGlsl, trailDrop } from "@/shared/lib/ripple";

// Ripples are soft, so half resolution looks the same and costs a quarter.
const SCALE = 0.5;

const vertex = `attribute vec2 position; void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

// Transparent water: only the lit and shaded sides of each ripple are painted.
const fragment = `
  precision highp float;
  uniform float uHeight;
  ${rippleGlsl}
  void main() {
    vec2 slope = ripple(vec2(gl_FragCoord.x, uHeight - gl_FragCoord.y) / ${SCALE.toFixed(1)});
    float light = dot(slope, normalize(vec2(-0.5, -0.85)));
    float glint = pow(max(light, 0.0), 3.0);
    float lit = max(light, 0.0) * 0.24 + glint * 0.5;
    float shade = max(-light, 0.0) * 0.22;
    gl_FragColor = vec4(vec3(1.0, 0.9, 0.95) * lit, min(lit + shade, 1.0));
  }
`;

function createWater(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false });
  const program = gl?.createProgram();
  if (!gl || !program) return null;

  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uDrops = gl.getUniformLocation(program, "uDrops");
  const uCount = gl.getUniformLocation(program, "uCount");
  const uHeight = gl.getUniformLocation(program, "uHeight");

  return {
    resize() {
      canvas.width = Math.round(window.innerWidth * SCALE);
      canvas.height = Math.round(window.innerHeight * SCALE);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uHeight, canvas.height);
    },
    /** Draws one frame; false once the water is still. */
    draw() {
      const { data, count } = readDrops();
      gl.uniform4fv(uDrops, data);
      gl.uniform1i(uCount, count);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return count > 0;
    },
  };
}

/** Film grain over every page, and water that ripples where the pointer moves or taps. */
export default function ScreenFx() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const water = createWater(ref.current);
    if (!water) return;

    let frame = 0;
    const tick = () => {
      frame = water.draw() ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      trailDrop(e.clientX, e.clientY);
      wake();
    };
    const down = (e: PointerEvent) => {
      addDrop(e.clientX, e.clientY, 1);
      wake();
    };

    water.resize();
    window.addEventListener("resize", water.resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", water.resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
    };
  }, [reduced]);

  return (
    <div aria-hidden="true">
      <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[79] size-full" />
      <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
        <div className="grain" />
      </div>
    </div>
  );
}
