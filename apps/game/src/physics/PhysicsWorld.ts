import * as CANNON from "cannon";

export default class PhysicsWorld {
  private world: CANNON.World;

  constructor() {
    this.world = new CANNON.World();
    this.world.gravity.set(0, 0, 0);
    this.world.solver.iterations = 20;

    window.deltaUpdater.add(this.step.bind(this));
  }

  step(delta: number) {
    this.world.step(1 / 60, delta, 3);
  }

  add(body: CANNON.Body) {
    this.world.addBody(body);
  }

  remove(body: CANNON.Body) {
    this.world.remove(body);
  }
}
