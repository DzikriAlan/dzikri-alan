"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useInView, useReducedMotion } from "framer-motion";
import * as THREE from "three";

import { readDrops, rippleGlsl } from "@/shared/lib/ripple";

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

// Vertical light columns that drift, bend toward the pointer and refract under the ripples.
const fragment = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec4 uBox;
  ${rippleGlsl}
  varying vec2 vUv;
  float hash(float n) { return fract(sin(n) * 43758.5453); }
  void main() {
    vec2 uv = vUv + ripple(uBox.xy + vec2(vUv.x, 1.0 - vUv.y) * uBox.zw) * vec2(-26.0, 26.0) / uBox.zw;
    float pull = exp(-6.0 * distance(uv, uPointer));
    float x = uv.x * 48.0 + sin(uv.y * 3.0 + uTime * 0.4) * 0.6 + pull * 2.5;
    float id = floor(x);
    float line = pow(1.0 - abs(fract(x) - 0.5) * 2.0, 6.0);
    float flow = 0.5 + 0.5 * sin(uv.y * 4.0 - uTime * (0.4 + hash(id)) + hash(id) * 6.28);
    float fade = smoothstep(0.0, 0.7, 1.0 - uv.y);
    vec3 lime = vec3(0.82, 0.62, 0.73);
    vec3 teal = vec3(0.36, 0.24, 0.3);
    vec3 col = mix(teal, lime, flow) * line * flow * (fade * 0.45 + pull * 0.6);
    gl_FragColor = vec4(vec3(0.07) + col * 0.8, 1.0);
  }
`;

function Plane() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef(new THREE.Vector2(0.7, 0.6));
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.7, 0.6) },
      uBox: { value: new THREE.Vector4(0, 0, 1, 1) },
      uDrops: { value: readDrops().data },
      uCount: { value: 0 },
    }),
    [],
  );

  const canvas = useThree((state) => state.gl.domElement);

  // Window listener: the section content sits above the canvas and would swallow canvas events.
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.current.set((e.clientX - box.left) / box.width, 1 - (e.clientY - box.top) / box.height);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [canvas]);

  useFrame((_, delta) => {
    if (!material.current) return;
    material.current.uniforms.uTime.value += delta;
    material.current.uniforms.uPointer.value.lerp(pointer.current, 0.06);
    const box = canvas.getBoundingClientRect();
    material.current.uniforms.uBox.value.set(box.left, box.top, box.width, box.height);
    material.current.uniforms.uCount.value = readDrops().count;
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={material} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} />
    </mesh>
  );
}

export default function ShaderBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      {mounted && (
        <Canvas dpr={[1, 1.5]} frameloop={reduced ? "demand" : inView ? "always" : "never"}>
          <Plane />
        </Canvas>
      )}
    </div>
  );
}
