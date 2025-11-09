import * as THREE from "three";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader";

export default class Environment {
  private scene: THREE.Scene;
  private renderer: THREE.WebGLRenderer;
  private pmremGenerator: THREE.PMREMGenerator;

  constructor(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.pmremGenerator.compileEquirectangularShader();
  }

  loadHDR(path: string): void {
    new RGBELoader().load(path, (hdrEquirect) => {
      const envMap =
        this.pmremGenerator.fromEquirectangular(hdrEquirect).texture;

      // set background & lighting
      this.scene.background = envMap;
      this.scene.environment = envMap;

      hdrEquirect.dispose();
    });
  }

  dispose(): void {
    this.pmremGenerator.dispose();
  }
}
