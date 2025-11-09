import * as THREE from "three";

export default class ShipExhaustView {
  exhaust!: THREE.Mesh;
  exhaustIntensity: number = 0;

  constructor(mesh: THREE.Mesh, name: string) {
    mesh.traverse((child) => {
      if (child.name.includes(name)) {
        child.traverse((subChild) => {
          if (subChild && subChild instanceof THREE.Mesh) {
            this.exhaust = subChild;
            subChild.material = subChild.material.clone();
            subChild.material.emissive = new THREE.Color(0xddeeff);
            subChild.material.emissiveIntensity = 0;
            subChild.material.needsUpdate = true;
          }
        });
      }
    });

    if (!this.exhaust) throw new Error("Exhaust not found");
  }

  setExhaustIntensity(intensity: number) {
    this.exhaustIntensity = intensity;
  }

  update() {
    const base = this.exhaustIntensity;
    const flicker = 0.2 * Math.sin(performance.now() * 0.02) * base;
    const intensity = base + flicker;

    this.exhaust.material.emissiveIntensity = base > 0 ? intensity : 0;
  }
}
