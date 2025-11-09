// systems/AISystem.ts
import { defineQuery } from "bitecs";
import { AIShip } from "../components/AIShip";
import { PhysicsHandle } from "../components/PhysicsHandle";
import { TargetRef } from "../components/TargetRef";
import { bodies } from "../physics/bodies";
import * as CANNON from "cannon";
import { ShipInput } from "../components/ShipInput";

const aiQuery = defineQuery([AIShip, PhysicsHandle, TargetRef]);

export function AISystem(world: any, delta: number) {
  const eids = aiQuery(world);

  for (let i = 0; i < eids.length; i++) {
    const eid = eids[i];
    const bodyWrapper = bodies[PhysicsHandle.id[eid]];
    if (!bodyWrapper) continue;

    // get target entity
    const targetEid = TargetRef.id[eid];
    if (targetEid === undefined) continue;

    // get target physics
    const targetBodyWrapper = bodies[PhysicsHandle.id[targetEid]];
    if (!targetBodyWrapper) continue;

    // Compute direction from AI ship to target
    const aiPos = bodyWrapper.body.position;
    const targetPos = targetBodyWrapper.body.position;

    const dir = new CANNON.Vec3(
      targetPos.x - aiPos.x,
      targetPos.y - aiPos.y,
      targetPos.z - aiPos.z
    );
    dir.normalize();

    // Rotate toward target
    bodyWrapper.rotateTowards(dir, 5); // rotateTowards from BasicShipBody

    // Simple forward thrust
    bodyWrapper.applyForwardForce(50);

    // Optional: shooting logic

    const distance = bodyWrapper.body.position.distanceTo(
      targetBodyWrapper.body.position
    );
    const shootRange = 50;

    if (distance < shootRange) ShipInput.shoot[eid] = 1;
  }

  return world;
}
