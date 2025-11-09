import * as THREE from "three";

import prepareShaderMaterial from "./prepareShaderMaterial";
import { createPerlinWorleyTex } from "./textures/PerlinWorleyTex";

export type PlanetCloudsViewOptions = {
  seed: number;

  planetCenter: THREE.Vector3;
  planetRadius: number;
  cloudStart: number;
  cloudHeight: number;

  densityEdge1?: number;
  densityEdge2?: number;
};

export default class PlanetCloudsView {
  planetCenter: THREE.Vector3;
  planetRadius: number;
  cloudStart: number;
  cloudHeight: number;

  seed: number;
  private geometry: THREE.PlaneGeometry;
  private material: THREE.ShaderMaterial;
  mesh: THREE.Mesh;
  private uniforms: Record<string, { value: unknown }>;

  constructor({
    seed = Math.random() * 1000,
    planetCenter,
    planetRadius,
    cloudStart,
    cloudHeight,
    densityEdge1 = 0.2,
    densityEdge2 = 0.6,
  }: PlanetCloudsViewOptions) {
    this.seed = seed;

    this.planetCenter = planetCenter;
    this.planetRadius = planetRadius;
    this.cloudStart = cloudStart;
    this.cloudHeight = cloudHeight;

    this.geometry = new THREE.PlaneGeometry(2, 2);
    console.log(this.planetCenter);

    const texture = createPerlinWorleyTex();

    this.uniforms = {
      seed: { value: this.seed },
      time: window.worldState.time,

      planetCenter: { value: this.planetCenter },
      planetRadius: { value: this.planetRadius },
      cloudInner: { value: this.planetRadius + this.cloudStart },
      cloudOuter: {
        value: this.planetRadius + this.cloudStart + this.cloudHeight,
      },

      sunPosition: { value: window.worldState.sunPosition },
      perlinWorleyTex: { value: texture },
      densityEdge1: { value: densityEdge1 },
      densityEdge2: { value: densityEdge2 },

      projectionMatrixInverse: { value: new THREE.Matrix4() },
    };
    this.material = prepareShaderMaterial({ uniforms: this.uniforms });

    this.mesh = new THREE.Mesh(this.geometry, this.material);

    this.mesh.frustumCulled = false;

    const mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide });
    mat.wireframe = true;
    const mesh2 = new THREE.Mesh(
      new THREE.SphereGeometry(
        this.planetRadius + this.cloudStart + this.cloudHeight
      ),
      mat
    );
    mesh2.position.set(0, 0, -3000);
    window.scene.scene.add(mesh2);

    const mesh3 = new THREE.Mesh(
      new THREE.SphereGeometry(this.planetRadius),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(0x000099) })
    );
    mesh3.position.set(0, 0, -3000);
    window.scene.scene.add(mesh3);
  }

  update(delta: number) {
    this.material.uniforms.projectionMatrixInverse.value.copy(
      window.camera.projectionMatrixInverse
    );
    // this.mesh.position.copy(window.camera.target.position);
    // this.mesh.quaternion.copy(window.camera.target.quaternion); // align with player's view
    // this.mesh.translateZ(-100);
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
