import { world } from "./World";
import { ShipPhysicsSystem } from "./systems/ShipPhysicsSystem";
import { RenderSyncSystem } from "./systems/RenderSyncSystem";
import { ShipControlSystem } from "./systems/ShipControlSystem";
import { ShipShootingSystem } from "./systems/ShipShootingSystem";
import { MissilePhysicsSystem } from "./systems/MissilePhysicsSystem";
import { ShipExhaustSystem } from "./systems/ShipExhaustSystem";
export class SystemsManager {
  private systems: ((world: any, delta: number) => any)[] = [];

  constructor() {
    this.systems.push(ShipPhysicsSystem);
    this.systems.push(MissilePhysicsSystem);
    this.systems.push(RenderSyncSystem);
    // this.systems.push(EnemySpawnSystem);
    this.systems.push(ShipControlSystem);
    this.systems.push(ShipShootingSystem);
    this.systems.push(ShipExhaustSystem);

    this.systems.forEach((system) =>
      window.deltaUpdater.add((delta) => system(world, delta))
    );
  }
}
