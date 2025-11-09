import { defineQuery } from "bitecs";
import { PhysicsHandle, missileBodies } from "../components/PhysicsHandle";
import type BasicBody from "@game/physics/bodies/BasicBody";
import { MissileTag } from "../components/MissileTag";

const physicsQuery = defineQuery([PhysicsHandle, MissileTag]);

export function MissilePhysicsSystem(world: any, delta: number) {
  for (const eid of physicsQuery(world)) {
    const body = missileBodies[PhysicsHandle.id[eid]] as BasicBody;

    body.update();
  }
  return world;
}
