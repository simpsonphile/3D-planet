import modelMap from "@game/data/models";
import ModelManager from "@game/core/ModelManager";

export default class ModelLoader {
  constructor() {}

  async load() {
    const modelManager = ModelManager.getInstance();

    await Promise.all(
      Object.entries(modelMap).map(([name, path]) =>
        modelManager.loadModel(name, path)
      )
    );
  }
}
