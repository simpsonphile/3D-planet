import * as THREE from "three";

import { colorsToUniforms } from "./utilities";
import { defaultColors } from "./data";

import type { Colors, PlanetViewOptions } from "./types";
import CubeSphereGeometry from "@game/core/geometries/CubeSphereGeometry";
import prepareShaderMaterial from "./prepareShaderMaterial";

import LOD from "@game/core/geometries/CubeSphereGeometry/LOD";

export default class PlanetView {
  radius: number;
  seed: number;
  private geometry: CubeSphereGeometry;
  private material: THREE.ShaderMaterial;
  mesh: THREE.Mesh;
  colors?: Colors;

  constructor({
    radius = 1,
    seed = Math.random() * 1000,
    waterElevation = 0.5,
    elevationScale = 100.0,
    snowTempThreshold = 0.3,
    colors,
  }: PlanetViewOptions) {
    this.radius = radius;
    this.seed = seed;

    // todo move out of view, pass it
    // make store so you can change values out of video settings
    // distance to patch should be not from middle but from any point
    // don't render not visible part of mesh
    const levels = [1200, 1200, 1200, 1200, 1200];
    this.geometry = new CubeSphereGeometry({
      radius,
      segments: 4,
      maxLevel: levels.length,
      minLevel: 0,
    });

    this.colors = colors;

    const uniforms = {
      seed: { value: this.seed },
      time: window.worldState.time,
      baseRadius: { value: this.radius },
      elevationScale: { value: elevationScale },
      waterElevation: { value: waterElevation },
      snowTempThreshold: { value: snowTempThreshold },

      meshWorldPosition: { value: new THREE.Vector3(0, 0, 0) },
      sunPosition: { value: window.worldState.sunPosition },

      ...colorsToUniforms({ ...defaultColors, ...colors }),
    };

    this.material = prepareShaderMaterial({ uniforms });

    this.mesh = new THREE.Mesh(this.geometry, this.material);

    const x = new LOD({
      mesh: this.mesh,
      patches: this.geometry.patches,
      levels,
      geometry: this.geometry,
    });
  }

  updateUniforms(changed: Record<string, any>) {
    if (changed.elevationScale) {
      this.material.uniforms.elevationScale.value = changed.elevationScale;
    }

    if (changed.waterElevation) {
      this.material.uniforms.waterElevation.value = changed.waterElevation;
    }

    if (changed.seed) {
      this.material.uniforms.seed.value = changed.seed;
    }

    if (changed.colors) {
      const colors = Object.fromEntries(
        Object.entries(changed.colors).map(([colorName, colorValue]) => [
          colorName,
          new THREE.Color(colorValue as number),
        ])
      );

      Object.keys(colors).forEach((color) => {
        this.material.uniforms[color].value = colors[color];
      });
    }
  }

  update() {
    const position = new THREE.Vector3();
    this.mesh.getWorldPosition(position);
    this.material.uniforms.meshWorldPosition.value = position;
  }
}
