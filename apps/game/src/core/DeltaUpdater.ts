import * as THREE from "three";

type UpdateFunc = (time: number) => void;

type WrappedFunc = {
  (delta: number, elapsedTime: number): void;
  _original: UpdateFunc;
};

class DeltaUpdater {
  private clock: THREE.Clock;
  private funcs: WrappedFunc[];

  constructor() {
    this.clock = new THREE.Clock();
    this.funcs = [];
  }

  has(func: UpdateFunc) {
    return this.funcs.find((wrapped) => wrapped._original === func);
  }

  add(func: UpdateFunc, isDelta: boolean = true) {
    const wrapped: WrappedFunc = (delta, elapsedTime) =>
      func(isDelta ? delta : elapsedTime);

    wrapped._original = func;

    this.funcs.push(wrapped);
  }

  remove(func: UpdateFunc) {
    this.funcs = this.funcs.filter((wrapped) => wrapped._original !== func);
  }

  update() {
    const delta = this.clock.getDelta();
    const elapsedTime = this.clock.getElapsedTime();
    this.funcs.forEach((func) => func(delta, elapsedTime));
  }
}

export default DeltaUpdater;
