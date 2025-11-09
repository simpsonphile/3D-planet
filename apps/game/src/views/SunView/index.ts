import * as THREE from "three";

type SunViewOptions = {
  radius?: number;
  color?: string;
};

type OptionalPosition = { x?: number; y?: number; z?: number };

export default class SunView {
  radius: number;
  private geometry: THREE.SphereGeometry;
  private material: THREE.MeshStandardMaterial;
  mesh: THREE.Group;
  light: THREE.DirectionalLight;

  constructor({ radius = 1, color = "#ffffee" }: SunViewOptions) {
    this.radius = radius;
    this.geometry = new THREE.SphereGeometry(radius);

    this.material = new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      emissive: new THREE.Color(color),
      emissiveIntensity: 3,
      toneMapped: false,
    });

    this.light = new THREE.DirectionalLight(new THREE.Color(color), 3);

    this.mesh = new THREE.Group();
    this.mesh.add(new THREE.Mesh(this.geometry, this.material));
    this.mesh.add(this.light);
  }

  setPosition(position: OptionalPosition) {
    const { x, y, z } = position;
    if (x !== undefined) {
      this.mesh.position.x = x;
      window.worldState.sunPosition.x = x;
    }
    if (y !== undefined) {
      this.mesh.position.y = y;
      window.worldState.sunPosition.y = y;
    }
    if (z !== undefined) {
      this.mesh.position.z = z;
      window.worldState.sunPosition.z = z;
    }
  }

  update(changed: SunViewOptions & { position?: OptionalPosition }) {
    if (changed.color) {
      this.light.color =
        this.material.color =
        this.material.emissive =
          new THREE.Color(changed.color);
    }

    if (changed.position) this.setPosition(changed.position);
  }
}
