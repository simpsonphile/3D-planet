import * as THREE from "three";

export default class WorldState {
  static instance = new WorldState();

  private initialized = false;
  sunPosition = new THREE.Vector3();
  time = { value: 0.0 };

  init() {
    if (this.initialized) return;
    window.deltaUpdater.add(this.update.bind(this));
    this.initialized = true;
  }

  private update(delta: number) {
    this.time.value += delta;
  }
}
