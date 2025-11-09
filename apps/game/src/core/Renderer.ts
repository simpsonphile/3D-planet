import * as THREE from "three";
import {
  EffectComposer,
  UnrealBloomPass,
  RenderPass,
} from "three/examples/jsm/Addons.js";

export default class Renderer extends THREE.WebGLRenderer {
  private resizeHandlerBind: () => void;
  private composer!: EffectComposer;
  bloomPass!: UnrealBloomPass;
  scene: THREE.Scene;
  camera: THREE.Camera;

  constructor({
    parent,
    antialias = true,
    scene,
    camera,
  }: {
    parent: HTMLElement;
    antialias?: boolean;
    scene: THREE.Scene;
    camera: THREE.Camera;
  }) {
    super({ antialias });
    this.scene = scene;
    this.camera = camera;
    this.setSize(window.innerWidth, window.innerHeight);
    parent.appendChild(this.domElement);

    // bind resize handler
    this.resizeHandlerBind = this.resizeHandler.bind(this);
    window.addEventListener("resize", this.resizeHandlerBind);

    this.initPostProcessing();
  }

  private initPostProcessing() {
    this.composer = new EffectComposer(this);
    this.composer.addPass(new RenderPass(this.scene, this.camera));

    // Configure bloom
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      1.5, // strength
      0.4, // radius
      0.85 // threshold
    );
    this.composer.addPass(this.bloomPass);
  }

  renderScene() {
    this.composer.render();
  }

  private resizeHandler() {
    this.setSize(window.innerWidth, window.innerHeight);
  }

  dispose() {
    window.removeEventListener("resize", this.resizeHandlerBind);
    super.dispose();
  }
}
