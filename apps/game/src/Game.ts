import Renderer from "./core/Renderer";
import InputController from "./core/InputController";
import SceneManager from "./core/SceneManager";
import ModelLoader from "./loaders/ModelLoader";
import GameLoop from "./core/GameLoop";
import initGameContext from "./GameContext";
import PointerLock from "./core/PointerLock";

import { createPlayer } from "./esc/prefabs/player";
import { SystemsManager } from "./esc/SystemsManager";
import { createPlanet } from "./esc/prefabs/planet";
import { createSun } from "./esc/prefabs/sun";
import { createStoreSubscribers } from "@front/stores/helpers";

export default class Game {
  inputController!: InputController;
  renderer!: Renderer;
  sceneManager!: SceneManager;
  game!: GameLoop;
  pointerLock: PointerLock;

  constructor(private parentElement: HTMLElement) {
    initGameContext({ parentElement });
    this.pointerLock = new PointerLock({
      domElement: this.parentElement,
      onChange: (state) => {
        window.stores.controlsStore
          .getState()
          .set({ isControlsEnabled: state });
      },
    });
    this.pointerLock.init();
    this.init();
  }

  async init() {
    await new ModelLoader().load();

    this.initInputController();

    createPlayer();

    window.deltaUpdater.add(window.camera.update.bind(window.camera));
    this.game = new GameLoop({ camera: window.camera });

    this.initSun();

    this.initFullPlanet();

    new SystemsManager();
  }

  initFullPlanet() {
    createPlanet({
      seed: 1,
      radius: 1000,
      cloudsRadius: 1400,
      atmosphereRadius: 1800,
      elevationScale: 300,
      startingPosition: { x: 0, y: 0, z: -3000 },
    });
  }

  initSun() {
    createSun({
      radius: 5000,
    });
  }

  initInputController() {
    this.inputController = new InputController({
      onKeyDown: (keys) => {
        window.commandManager.executeDown(keys);
      },
      onKeyUp: (keys) => {
        window.commandManager.executeUp(keys);
      },
      onMouseMove: (event) => {
        window.camera.updateCameraRotation(event.deltaX, event.deltaY);
      },
    });

    createStoreSubscribers(
      window.stores.controlsStore,
      (changed) =>
        (this.inputController.controlsEnabled = !!changed.isControlsEnabled)
    );
  }
  dispose() {
    this?.game?.dispose();
  }
}
