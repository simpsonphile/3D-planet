export type DefaultKeyConfig = {
  movement: {
    up: string[];
    left: string[];
    right: string[];
    down: string[];
    shoot: string[];
  };
};

const defaultKeyConfig: DefaultKeyConfig = {
  movement: {
    up: ["KeyW", "ArrowUp"],
    left: ["KeyA", "ArrowLeft"],
    right: ["KeyD", "ArrowRight"],
    down: ["KeyS", "ArrowDown"],
    shoot: ["Space"],
  },
};

export default defaultKeyConfig;
