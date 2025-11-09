export function fract(v: number) {
  return v - Math.floor(v);
}

// --- Simple noise function ---
export function rand(x: number, y: number, z = 0) {
  return fract(Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453);
}

// Smooth interpolation
export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function hash3(x: number, y: number, z: number): number {
  let h = x * 374761393 + y * 668265263 + z * 2147483647;
  h = (h ^ (h >> 13)) * 1274126177;
  return (h ^ (h >> 16)) >>> 0; // unsigned
}

// returns 0..1 float
function rand3(x: number, y: number, z: number): number {
  return hash3(x | 0, y | 0, z | 0) / 4294967295;
}

export function smoothstep(edge0, edge1, x) {
  // Scale and clamp x to the 0..1 range
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0.0), 1.0);
  // Hermite cubic interpolation
  return t * t * (3.0 - 2.0 * t);
}

// 2D value noise
export function noise2D(x: number, y: number) {
  const xi = Math.floor(x),
    yi = Math.floor(y);
  const xf = x - xi,
    yf = y - yi;

  const tl = rand(xi, yi);
  const tr = rand(xi + 1, yi);
  const bl = rand(xi, yi + 1);
  const br = rand(xi + 1, yi + 1);

  const xt = lerp(tl, tr, xf);
  const xb = lerp(bl, br, xf);

  return lerp(xt, xb, yf);
}

export function noise3D(x: number, y: number, z: number) {
  const xi = Math.floor(x),
    yi = Math.floor(y),
    zi = Math.floor(z);
  const xf = x - xi,
    yf = y - yi,
    zf = z - zi;

  // get pseudo-random values at cube corners
  const c000 = rand3(xi, yi, zi);
  const c100 = rand3(xi + 1, yi, zi);
  const c010 = rand3(xi, yi + 1, zi);
  const c110 = rand3(xi + 1, yi + 1, zi);
  const c001 = rand3(xi, yi, zi + 1);
  const c101 = rand3(xi + 1, yi, zi + 1);
  const c011 = rand3(xi, yi + 1, zi + 1);
  const c111 = rand3(xi + 1, yi + 1, zi + 1);

  // interpolate along x
  const x00 = lerp(c000, c100, xf);
  const x10 = lerp(c010, c110, xf);
  const x01 = lerp(c001, c101, xf);
  const x11 = lerp(c011, c111, xf);

  // interpolate along y
  const xy0 = lerp(x00, x10, yf);
  const xy1 = lerp(x01, x11, yf);

  // interpolate along z
  return lerp(xy0, xy1, zf);
}

// FBM using value noise
export function fbm(
  x: number,
  y: number,
  octaves = 3,
  lacunarity = 2.0,
  gain = 0.5
) {
  let amplitude = 1.0;
  let frequency = 1.0;
  let sum = 0.0;
  let maxSum = 0.0;

  for (let i = 0; i < octaves; i++) {
    sum += noise2D(x * frequency, y * frequency) * amplitude;
    maxSum += amplitude;
    frequency *= lacunarity;
    amplitude *= gain;
  }

  return sum / maxSum;
}

export function fbm3D(
  x: number,
  y: number,
  z: number,
  octaves = 3,
  lacunarity = 2.0,
  gain = 0.5
) {
  let amplitude = 1.0;
  let frequency = 1.0;
  let sum = 0.0;
  let maxSum = 0.0;

  for (let i = 0; i < octaves; i++) {
    sum += noise3D(x * frequency, y * frequency, z * frequency) * amplitude;
    maxSum += amplitude;
    frequency *= lacunarity;
    amplitude *= gain;
  }

  return sum / maxSum;
}

export function mix(a, b, t) {
  return a * (1 - t) + b * t;
}

// -------------------------------------------------
// Curl noise for swirling flow fields
// -------------------------------------------------
export function curlNoise(x: number, y: number) {
  const eps = 0.0005;

  // noise derivatives using finite differences
  const n1 = fbm(x, y + eps);
  const n2 = fbm(x, y - eps);
  const a = (n1 - n2) / (2 * eps);

  const n3 = fbm(x + eps, y);
  const n4 = fbm(x - eps, y);
  const b = (n3 - n4) / (2 * eps);

  // curl = (∂n/∂y, -∂n/∂x)
  return {
    x: a,
    y: -b,
  };
}

export function worley(x: number, y: number, cells = 8) {
  let minDist = 1.0;

  for (let j = 0; j < cells; j++) {
    for (let i = 0; i < cells; i++) {
      const fx = i + rand(i, j);
      const fy = j + rand(j, i);

      const dx = x - fx / cells;
      const dy = y - fy / cells;

      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < minDist) minDist = d;
    }
  }
  return minDist;
}

// export function worley3DSlow(x: number, y: number, z: number, cells = 8) {
//   let minDist = 1.0;

//   for (let k = 0; k < cells; k++) {
//     for (let j = 0; j < cells; j++) {
//       for (let i = 0; i < cells; i++) {
//         // feature point in cell
//         const fx = i + rand3(i, j, k);
//         const fy = j + rand3(j, i, k);
//         const fz = k + rand3(k, i, j);

//         // distance to point
//         const dx = x - fx / cells;
//         const dy = y - fy / cells;
//         const dz = z - fz / cells;

//         const d = Math.sqrt(dx * dx + dy * dy + dz * dz);

//         if (d < minDist) minDist = d;
//       }
//     }
//   }

//   return minDist;
// }

export function worley3D(
  x: number,
  y: number,
  z: number,
  cellCount = 8
): number {
  // Convert world coords → cell space
  const px = x * cellCount;
  const py = y * cellCount;
  const pz = z * cellCount;

  const ix = Math.floor(px);
  const iy = Math.floor(py);
  const iz = Math.floor(pz);

  let minDist = 1e9;

  // Only 27 checks
  for (let dz = -1; dz <= 1; dz++) {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const cx = ix + dx;
        const cy = iy + dy;
        const cz = iz + dz;

        const fx = cx + rand3(cx, cy, cz);
        const fy = cy + rand3(cy, cz, cx);
        const fz = cz + rand3(cz, cx, cy);

        const dxp = fx - px;
        const dyp = fy - py;
        const dzp = fz - pz;

        const d = dxp * dxp + dyp * dyp + dzp * dzp;
        if (d < minDist) minDist = d;
      }
    }
  }

  return Math.sqrt(minDist);
}

export function remap(x: number, a: number, b: number, c: number, d: number) {
  return ((x - a) / (b - a)) * (d - c) + c;
}

type m = (x: number, y: number, z: number) => number;

export function perlinWorley3D(
  x: number,
  y: number,
  z: number,
  perlinFn: m,
  worleyFn: m,
  warp: number,
  mix: number
) {
  // 1. Base perlin sample
  const p0 = perlinFn(x, y, z);

  // 2. Worley value (0..1)
  const w = worleyFn(x, y, z);

  // 3. Convert Worley to signed offset (-0.5 .. +0.5)
  const wCentered = w - 0.5;

  // 4. Warp Perlin coordinates
  const wx = x + wCentered * warp;
  const wy = y + wCentered * warp;
  const wz = z + wCentered * warp;

  // 5. Warped Perlin sample
  const p1 = perlinFn(wx, wy, wz);

  // 6. Blend between original + warped
  // return p0 * (1 - mix) + p1 * mix;

  return p1;
}
