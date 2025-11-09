import { defineQuery } from "bitecs";
import { PhysicsHandle, bodies } from "../components/PhysicsHandle";
import type BasicBody from "@game/physics/bodies/BasicBody";
import { ShipTag } from "../components/ShipTag";

const physicsQuery = defineQuery([PhysicsHandle, ShipTag]);

export function ShipPhysicsSystem(world: any, delta: number) {
  for (const eid of physicsQuery(world)) {
    const body = bodies[PhysicsHandle.id[eid]] as BasicBody;

    // console.log(body);

    body.update(); // clamp speed / corrective force
  }
  return world;
}
