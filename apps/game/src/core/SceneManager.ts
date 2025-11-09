// SceneManager.ts
import * as THREE from "three";
import Environment from "@game/Environment";

export default class SceneManager {
  scene: THREE.Scene;
  environment?: Environment;

  constructor() {
    this.scene = new THREE.Scene();

    this.addLights();
  }

  setEnvironment(renderer: THREE.WebGLRenderer) {
    this.environment = new Environment(this.scene, renderer);
  }

  async loadHDR(hdrPath: string) {
    if (!this.environment) return;
    await this.environment.loadHDR(hdrPath);
  }

  private addLights() {
    this.scene.add(new THREE.AmbientLight("#fff", 0.21));
  }

  getScene() {
    return this.scene;
  }

  dispose() {
    this?.environment?.dispose();
  }
}
