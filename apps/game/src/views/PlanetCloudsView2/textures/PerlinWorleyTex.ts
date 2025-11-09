import * as THREE from "three";
import { fbm3D, perlinWorley3D, worley3D } from "../math";

// --- WEATHER MAP GENERATOR ---
export function createPerlinWorleyTex(res = 128) {
  const data = new Float32Array(res * res * res * 4);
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
        const i = (z * res * res + y * res + x) * 4;
        data[i + 0] = v; // R = cloud coverage
        data[i + 1] = 1; // free slot
        data[i + 2] = 1; // free slot
        data[i + 3] = 1; // free slot
      }
    }
  }

  // scanMinMax(data);

  const tex = new THREE.Data3DTexture(
    data,
    res,
    res,
    res
    // THREE.RGBAFormat,
    // THREE.FloatType
  );
  tex.wrapS = tex.wrapT = tex.wrapR = THREE.RepeatWrapping;
  tex.type = THREE.FloatType;
  tex.format = THREE.RGBAFormat;
  tex.internalFormat = "RGBA32F"; // needed in WebGL2
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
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

export function createBoxWith3DTexture(texture3D) {
  const geometry = new THREE.BoxGeometry(10, 10, 10);

  const material = new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      tex3D: { value: texture3D },
    },
    vertexShader: /* glsl */ `
      varying vec3 vPos;
      void main() {
        vPos = position; // shift to [0,1] for texture coords
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler3D tex3D;
      varying vec3 vPos;

      void main() {
        // vec3 coord = clamp(vPos / 10.0, 0.0, 1.0);
        vec3 coord = vPos * 0.1 + 0.5;
        float val = texture(tex3D, coord).r;
        gl_FragColor = vec4(vec3(1.0), val);
        // gl_FragColor = vec4(1.0);
      }
    `,
  });

  console.log(texture3D);

  const mesh = new THREE.Mesh(geometry, material);
  return mesh;
}
