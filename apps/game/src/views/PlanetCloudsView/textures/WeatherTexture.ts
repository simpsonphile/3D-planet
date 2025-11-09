import * as THREE from "three";
import { fbm3D, perlinWorley3D, worley3D } from "../math";

// --- WEATHER MAP GENERATOR ---
export function createWeatherTexture(res = 128) {
  const data = new Float32Array(res * res * 4);
  for (let z = 0; z < res; z++) {
    for (let y = 0; y < res; y++) {
      for (let x = 0; x < res; x++) {
        const nx = x / res;
        const ny = y / res;
        const nz = z / res;

        const fbmFreq = 10.0;
        const worleyFreq = 1.0;

        let v = perlinWorley3D(
          nx,
          ny,
          nz,
          (x, y, z) => fbm3D(x * fbmFreq, y * fbmFreq, z * fbmFreq, 5),
          (x, y, z) =>
            worley3D(x * worleyFreq, y * worleyFreq, z * worleyFreq, 12),
          0.1,
          0.5
        );

        // contrast
        v **= 1.5;

        // Write into texture
        const i = (y * res + x) * 4;
        data[i + 0] = v; // R = cloud coverage
        data[i + 1] = 1; // free slot
        data[i + 2] = 1; // free slot
        data[i + 3] = 1; // free slot
      }
    }
  }

  // scanMinMax(data);

  const tex = new THREE.DataTexture(
    data,
    res,
    res,
    THREE.RGBAFormat,
    THREE.FloatType
  );
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;

  return tex;
}

function scanMinMax(data: Float32Array) {
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;

  for (let i = 0; i < data.length; i += 4) {
    const v = data[i]; // using R channel
    if (v < min) min = v;
    if (v > max) max = v;
  }

  console.log("Weather texture min:", min, "max:", max);
}
