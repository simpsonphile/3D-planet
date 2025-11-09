import type Camera from "./camera/Camera";

type GameLoopProps = {
  camera: Camera;
};

export default class GameLoop {
  camera: Camera;

  constructor({ camera }: GameLoopProps) {
    this.camera = camera;

    this.loop();
  }

  private loop() {
    requestAnimationFrame(this.loop.bind(this));

    window.renderer.renderScene();
    window.deltaUpdater.update();
  }

  dispose(): void {
    window.scene.dispose();
    window.renderer.dispose();
  }
}
