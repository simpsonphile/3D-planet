import * as THREE from "three";

import type { AtmosphereViewOptions } from "./types";

import prepareShaderMaterial from "./prepareShaderMaterial";

export default class AtmosphereView {
  radius: number;
  seed: number;
  private geometry: THREE.SphereGeometry;
  private material: THREE.ShaderMaterial;
  mesh: THREE.Mesh;

  constructor({
    radius = 1,
    planetRadius,
    seed = Math.random() * 1000,
    dayColor,
    sunsetColor,
  }: AtmosphereViewOptions) {
    this.radius = radius;
    this.seed = seed;

    this.geometry = new THREE.SphereGeometry(radius, 128, 128);

    const uniforms = {
      time: window.worldState.time,
      seed: { value: seed },
      sunPosition: { value: window.worldState.sunPosition },
      meshWorldPosition: { value: new THREE.Vector3(0, 0, 0) },
      planetRadius: { value: planetRadius },
      radius: { value: radius },
      visibilityLeft: { value: -0.6 },
      visibilityRight: { value: 0.2 },
      dayColor: { value: new THREE.Color(dayColor) },
      sunsetColor: { value: new THREE.Color(sunsetColor) },
    };

    this.material = prepareShaderMaterial({ uniforms });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
  }

  updateUniforms(changed: Record<string, any>) {
    if (changed.radius) {
      this.material.uniforms.radius.value = changed.radius;
    }

    if (changed.dayColor) {
      this.material.uniforms.dayColor.value = new THREE.Color(
        changed.dayColor as number
      );
    }

    if (changed.sunsetColor) {
      this.material.uniforms.sunsetColor.value = new THREE.Color(
        changed.sunsetColor as number
      );
    }
  }

  update(delta: number) {
    const position = new THREE.Vector3();
    this.mesh.getWorldPosition(position);

    // console.log(position);

    this.material.uniforms.meshWorldPosition.value = position;
  }
}
