import CommandManager from "./core/CommandManager";
import DeltaUpdater from "./core/DeltaUpdater";
import KeyConfig from "./core/KeyConfig";
import PhysicsWorld from "./physics/PhysicsWorld";
import Renderer from "./core/Renderer";
import SceneManager from "./core/SceneManager";
import ActorCamera from "./core/camera/ActorCamera";
import WorldState from "./WorldState";
import { AppStores } from "@front/stores/storeRegistry";
import bg from "@front/assets/bg.hdr";

declare global {
  interface Window {
    deltaUpdater: DeltaUpdater;
    commandManager: CommandManager;
    keyConfig: KeyConfig;
    renderer: Renderer;
    scene: SceneManager;
    physicsWorld: PhysicsWorld;
    camera: ActorCamera;
    worldState: WorldState;
    stores: typeof AppStores;
  }
}

type gameContextProps = {
  parentElement: HTMLElement;
};

// move to namespace like G
export default function initGameContext({ parentElement }: gameContextProps) {
  window.stores = AppStores;
  window.deltaUpdater = new DeltaUpdater();
  window.commandManager = new CommandManager();
  window.keyConfig = new KeyConfig();
  window.scene = new SceneManager();
  window.camera = new ActorCamera({ near: 0.1, far: 500000 });
  window.renderer = new Renderer({
    parent: parentElement,
    antialias: true,
    scene: window.scene.scene,
    camera: window.camera,
  });

  window.scene.setEnvironment(window.renderer);
  window.scene.loadHDR(bg);

  window.physicsWorld = new PhysicsWorld();
  window.worldState = new WorldState();
  window.worldState.init();
}
