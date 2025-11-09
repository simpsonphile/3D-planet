import * as THREE from "three";

class Camera extends THREE.PerspectiveCamera {
  private resizeHandlerBind: () => void;

  constructor(fov: number = 75, near: number = 0.1, far: number = 1000) {
    const aspect = window.innerWidth / window.innerHeight;
    super(fov, aspect, near, far);

    this.resizeHandlerBind = this.resizeHandler.bind(this);
    window.addEventListener("resize", this.resizeHandlerBind);
  }

  private resizeHandler() {
    console.log("camera resize trigger");
    this.aspect = window.innerWidth / window.innerHeight;
    this.updateProjectionMatrix();
  }

  dispose() {
    window.removeEventListener("resize", this.resizeHandlerBind);
  }
}

export default Camera;
