import * as THREE from "three";
import ModelManager from "@game/core/ModelManager";

export default abstract class ModelWrapper {
  mesh: THREE.Object3D;

  constructor(modelName?: string) {
    if (!modelName) {
      this.mesh = new THREE.Object3D();
      return;
    }

    const modelManager = ModelManager.getInstance();

    const model = modelManager.getModel(modelName);

    if (!model) throw new Error(`Model ${modelName} not loaded`);
    this.mesh = model;
  }

  update(delta: number) {}
}
