import * as THREE from "three";
import { createSoftParticleTexture, makeFBM } from "./helpers";
import { fragmentShader, vertexShader } from "./shaders";

type NebulaViewParams = {
  numParticles?: number;
  radius?: number;
  baseColors?: THREE.Color[];
  octaves?: number;
  lacunarity?: number;
  gain?: number;
  sizeMin?: number;
  sizeMax?: number;
};

export default class NebulaView {
  mesh: THREE.Points;

  constructor({
    numParticles = 50000,
    radius = 50,
    baseColors = [
      new THREE.Color(0xff5555), // red-ish
      new THREE.Color(0x55aaff), // blue-ish
      new THREE.Color(0xffff88), // yellow-ish
    ],
    octaves = 4,
    lacunarity = 2,
    gain = 0.5,
    sizeMax = 10,
    sizeMin = 0.1,
  }: NebulaViewParams) {
    // Create a buffer geometry
    const geometry = new THREE.BufferGeometry();
    const positions = [];
    const colors = [];
    const sizes = [];
    const opacities = [];

    // console.log(baseColors);

    // Positions of points
    const positionNoise = makeFBM({ octaves, lacunarity, gain });
    const colorNoise = makeFBM({ octaves: 2, lacunarity: 2, gain: 0.5 });
    const sizeNoise = makeFBM({ octaves: 2, lacunarity: 2, gain: 0.5 });

    for (let i = 0; i < numParticles; i++) {
      const { x, y, z } = this.randomPointInSphere(radius);

      const noiseScale = 0.01;
      const density = this.computeDensityLayered(
        x,
        y,
        z,
        radius,
        positionNoise
      );

      if (Math.random() > density) {
        continue;
      }

      positions.push(x, y, z);

      const particleColor = this.computeColor(
        x,
        y,
        z,
        radius,
        colorNoise,
        baseColors
      );
      colors.push(particleColor.r, particleColor.g, particleColor.b);

      const sNoise = sizeNoise(x * noiseScale, y * noiseScale, z * noiseScale);
      sizes.push(sizeMin + (sizeMax - sizeMin) * ((sNoise + 1) / 2));

      opacities.push(this.computeOpacity(x, y, z, radius, positionNoise));
    }

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(positions), 3)
    );

    geometry.setAttribute(
      "color",
      new THREE.BufferAttribute(new Float32Array(colors), 3)
    );
    geometry.setAttribute(
      "size",
      new THREE.BufferAttribute(new Float32Array(sizes), 1)
    );
    geometry.setAttribute(
      "opacity",
      new THREE.BufferAttribute(new Float32Array(opacities), 1)
    );

    const particleTex = createSoftParticleTexture();

    // Simple material
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0.0 },
        pointTexture: { value: particleTex },
      },
      vertexShader,
      fragmentShader,
      vertexColors: true,
      transparent: true,
      opacity: 0.05,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.mesh = new THREE.Points(geometry, material);
  }

  private computeDensityLayered(
    x: number,
    y: number,
    z: number,
    radius: number,
    noiseFn: any
  ) {
    const dist = Math.sqrt(x * x + y * y + z * z);
    const noiseScale = 0.01;
    const noise = noiseFn(x * noiseScale, y * noiseScale, z * noiseScale);

    // Two peaks
    const peak1 = Math.exp(
      -Math.pow(dist - radius * 0.3, 2) / (2 * (radius * 0.1) ** 2)
    );
    const peak2 = Math.exp(
      -Math.pow(dist - radius * 0.7, 2) / (2 * (radius * 0.1) ** 2)
    );

    const baseDensity = Math.max(peak1, peak2);
    return baseDensity * (0.5 + 0.5 * noise);
  }

  private randomPointInSphere(radius: number) {
    const phi = Math.random() * Math.PI * 2;
    const costheta = Math.random() * 2 - 1;
    const u = Math.random();

    const theta = Math.acos(costheta);
    const r = radius * Math.cbrt(u); // uniform in volume

    const x = r * Math.sin(theta) * Math.cos(phi);
    const y = r * Math.sin(theta) * Math.sin(phi);
    const z = r * Math.cos(theta);

    return { x, y, z };
  }

  private computeOpacity(
    x: number,
    y: number,
    z: number,
    radius: number,
    noiseFn: any
  ) {
    const dist = Math.sqrt(x * x + y * y + z * z);

    const noiseScale = 0.01;
    const noise = noiseFn(x * noiseScale, y * noiseScale, z * noiseScale);

    const baseOpacity = 0.01 + 1 - dist / radius;

    return baseOpacity * (0.5 + 0.5 * noise);
  }

  private computeColor(
    x: number,
    y: number,
    z: number,
    radius: number,
    noiseFn: any,
    baseColors: THREE.Color[]
  ) {
    const dist = Math.sqrt(x * x + y * y + z * z);
    const brightness = 1.0 - dist / radius;

    const noiseScale = 0.01;
    const noise = noiseFn(x * noiseScale, y * noiseScale, z * noiseScale);

    const colorIndex =
      Math.floor(((noise + 1) / 2) * baseColors.length) % baseColors.length;
    const colorObject = baseColors[colorIndex];
    const particleColor = colorObject.clone();
    particleColor.offsetHSL(noise * 0.2, 0, brightness * 0.4);

    return particleColor;
  }

  // Optional: animate (e.g., rotation)
  update(delta: number) {
    this.mesh.rotation.y += delta * 0.02;
    this.mesh.rotation.x += delta * 0.01;
    this.mesh.material.uniforms.time.value += delta;
  }
}
