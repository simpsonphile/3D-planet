import * as THREE from "three";

import prepareShaderMaterial from "./prepareShaderMaterial";
// import WeatherTexTest from "./WeatherTextTest";
import { createWeatherTexture } from "./textures/WeatherTexture";

export type PlanetCloudsViewOptions = {
  radius?: number;
  seed?: number;

  densityEdge1?: number;
  densityEdge2?: number;
};

export default class PlanetCloudsView {
  radius: number;
  seed: number;
  private geometry: THREE.SphereGeometry;
  private material: THREE.ShaderMaterial;
  mesh: THREE.Mesh;
  private uniforms: Record<string, { value: unknown }>;

  constructor({
    radius = 1,
    seed = Math.random() * 1000,

    densityEdge1 = 0.2,
    densityEdge2 = 0.6,
  }: PlanetCloudsViewOptions) {
    this.radius = radius;
    this.seed = seed;

    // Sphere geometry for the planet
    this.geometry = new THREE.SphereGeometry(this.radius, 2048, 2048);

    this.uniforms = {
      seed: { value: this.seed },
      time: window.worldState.time,
      baseRadius: { value: this.radius },
      sunPosition: { value: window.worldState.sunPosition },
      meshWorldPosition: { value: new THREE.Vector3(0, 0, 0) },
      weatherTex: { value: createWeatherTexture() },
      densityEdge1: { value: densityEdge1 },
      densityEdge2: { value: densityEdge2 },
    };

    this.material = prepareShaderMaterial({ uniforms: this.uniforms });

    this.mesh = new THREE.Mesh(this.geometry, this.material);

    this.uniforms.meshWorldPosition.value = this.mesh.position;

    this.mesh.receiveShadow = true;
    this.mesh.castShadow = true;
  }

  update(delta: number) {
    const position = new THREE.Vector3();
    this.mesh.getWorldPosition(position);

    this.geometry.computeBoundingBox();

    // console.log(position);

    // console.log(position);

    this.material.uniforms.meshWorldPosition.value = position;
  }

  updateUniforms(changed: Record<string, any>) {
    if (changed.densityEdge1) {
      this.material.uniforms.densityEdge1.value = changed.densityEdge1;
    }
    if (changed.densityEdge2) {
      this.material.uniforms.densityEdge2.value = changed.densityEdge2;
    }
  }
}
