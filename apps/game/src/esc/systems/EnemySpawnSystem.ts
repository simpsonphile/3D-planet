import { defineQuery } from "bitecs";
import { PlayerTag } from "../components/PlayerTag";
import { PhysicsHandle } from "../components/PhysicsHandle";
import { bodies } from "../physics/bodies";
import { createEnemy } from "../prefabs/enemy";
// import { PhysicsHandle } from "../components/PhysicsHandle";
// import { bodies } from "../physics/bodies";
import * as THREE from "three";

const getRandom = (min: number, max: number) =>
  Math.random() * (max - min) + min;

const playerQuery = defineQuery([PlayerTag, PhysicsHandle]);

let spawnTimer = 0;
const spawnInterval = 1; // seconds

export function EnemySpawnSystem(world: any, delta: number) {
  spawnTimer += delta;
  if (spawnTimer < spawnInterval) return world;

  spawnTimer = 0;

  const players = playerQuery(world);

  for (const eid of players) {
    const body = bodies[PhysicsHandle.id[eid]];

    if (body && body.body) {
      const pos = body.body.position;
      const enemyPos = new THREE.Vector3(
        pos.x + getRandom(-100, 100),
        pos.y + getRandom(-100, 100),
        pos.z + getRandom(-100, 100)
      );
      const enemyRot = new THREE.Euler(
        Math.PI * Math.random(),
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      createEnemy(enemyPos, enemyRot);
    }
  }

  return world;
}
