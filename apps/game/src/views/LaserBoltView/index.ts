import * as THREE from "three";
import ModelWrapper from "../ModelWrapper";
import { fragmentShader, vertexShader } from "./shaders";

export default class LaserBoltView extends ModelWrapper {
  material: THREE.ShaderMaterial;
  constructor() {
    super();

    const geometry = new THREE.CylinderGeometry(0.1, 0.1, 10, 32);
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        coreColor: { value: new THREE.Color(0xffffff) }, // white hot
        // edgeColor: { value: new THREE.Color(0x44ccff) }, // blue glow
        edgeColor: { value: new THREE.Color(0xff1122) }, //

        emissiveIntensity: { value: 1.0 },
        time: { value: 0.0 },
      },
      vertexShader,
      fragmentShader,
    });

    const mesh = new THREE.Mesh(geometry, this.material);

    mesh.rotateX(Math.PI / 2);

    this.mesh.add(mesh);
  }

  update(delta: number) {
    this.material.uniforms.time.value += 0.1 * delta;
  }
}
