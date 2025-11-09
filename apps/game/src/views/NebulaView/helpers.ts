import { createNoise3D } from "simplex-noise";
import * as THREE from "three";
function createSoftParticleTexture(size = 128) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );

  gradient.addColorStop(0, "rgba(255,255,255,1)"); // center
  gradient.addColorStop(1, "rgba(255,255,255,0)"); // edge fade

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.Texture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function makeFBM({ octaves = 5, lacunarity = 2, gain = 0.5 } = {}) {
  const simplex = createNoise3D();

  return (x: number, y: number, z: number) => {
    let sum = 0;
    let freq = 1;
    let amp = 1;
    let max = 0;

    for (let i = 0; i < octaves; i++) {
      sum += amp * simplex(x * freq, y * freq, z * freq);
      max += amp;
      freq *= lacunarity;
      amp *= gain;
    }

    return sum / max;
  };
}

export { createSoftParticleTexture, makeFBM };
