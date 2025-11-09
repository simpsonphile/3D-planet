import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import * as THREE from "three";

export default class ModelManager {
  private static instance: ModelManager;

  private loader = new GLTFLoader();
  private models: Map<string, THREE.Object3D> = new Map();

  private constructor() {}

  public static getInstance(): ModelManager {
    if (!ModelManager.instance) {
      ModelManager.instance = new ModelManager();
    }
    return ModelManager.instance;
  }

  async loadModel(name: string, path: string): Promise<THREE.Object3D> {
    if (this.models.has(name)) {
      return this.models.get(name)!.clone();
    }

    const gltf = await this.loader.loadAsync(path);
    const model = gltf.scene;
    this.models.set(name, model);
    return model.clone();
  }

  getModel(name: string): THREE.Object3D | null {
    const model = this.models.get(name);
    return model ? model.clone() : null;
  }
}
