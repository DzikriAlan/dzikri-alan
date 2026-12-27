/** Water ripples left by the pointer. One list, drawn by ScreenFx and bent into the ShaderBackdrop lines. */

const MAX_DROPS = 20;
const LIFE = 1.7;
const SPACING = 38;

interface Drop {
  readonly x: number;
  readonly y: number;
  readonly born: number;
  readonly strength: number;
}

let drops: Drop[] = [];
let last = { x: 0, y: 0, at: -1 };
// x, y (viewport px), age in seconds, strength, for each drop.
const data = new Float32Array(MAX_DROPS * 4);

const seconds = () => performance.now() / 1000;

export function addDrop(x: number, y: number, strength: number) {
  drops = [...drops.slice(1 - MAX_DROPS), { x, y, born: seconds(), strength }];
}

/** Leaves a drop every few pixels of travel; faster strokes push harder. */
export function trailDrop(x: number, y: number) {
  const at = seconds();
  const distance = Math.hypot(x - last.x, y - last.y);
  const resting = at - last.at > 0.5;
  if (!resting && distance < SPACING) return;
  if (!resting) addDrop(x, y, Math.min(1, 0.3 + distance / (at - last.at) / 2600));
  last = { x, y, at };
}

/** The drops still moving, packed for the shaders. */
export function readDrops() {
  const at = seconds();
  drops = drops.filter((drop) => at - drop.born < LIFE);
  drops.forEach((drop, i) => data.set([drop.x, drop.y, at - drop.born, drop.strength], i * 4));
  return { data, count: drops.length };
}

/** `ripple(p)`: slope of the water at viewport pixel p. */
export const rippleGlsl = /* glsl */ `
  uniform vec4 uDrops[${MAX_DROPS}];
  uniform int uCount;
  vec2 ripple(vec2 p) {
    vec2 slope = vec2(0.0);
    for (int i = 0; i < ${MAX_DROPS}; i++) {
      if (i >= uCount) break;
      vec4 drop = uDrops[i];
      vec2 away = p - drop.xy;
      float r = length(away) + 0.001;
      float front = r - drop.z * 170.0;
      float fade = 1.0 - drop.z / ${LIFE.toFixed(1)};
      float ring = exp(-front * front / 1500.0) * fade * fade * drop.w * smoothstep(0.0, 14.0, r);
      slope += away / r * cos(front * 0.13) * ring;
    }
    return slope / (1.0 + 0.6 * length(slope));
  }
`;
