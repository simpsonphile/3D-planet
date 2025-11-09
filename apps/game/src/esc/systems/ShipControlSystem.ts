import { defineQuery } from "bitecs";
import { ShipInput } from "../components/ShipInput";
import { PhysicsHandle, bodies } from "../components/PhysicsHandle";
import type BasicShipBody from "@game/physics/bodies/BasicShipBody";
import * as CANNON from "cannon";

const shipQuery = defineQuery([ShipInput, PhysicsHandle]);

export function ShipControlSystem(world: any, delta: number) {
  const eid = shipQuery(world)[0];
  if (!eid) return world;
  const body = bodies[PhysicsHandle.id[eid]] as BasicShipBody;

  if (!body) return world;

  if (ShipInput.thrust[eid]) {
    body.applyForwardForce(100);

    const camQuat = window.camera.quaternion;
    const cannonQuat = new CANNON.Quaternion(
      camQuat.x,
      camQuat.y,
      camQuat.z,
      camQuat.w
    );

    body.setQuaternionLerp(cannonQuat, 0.05);
  }

  if (ShipInput.brake[eid]) {
    body.brake();
  }

  if (ShipInput.rollLeft[eid]) {
    window.camera.applyRoll(-Math.PI / 60);
    body.roll(-Math.PI / 60);
  }

  if (ShipInput.rollRight[eid]) {
    window.camera.applyRoll(Math.PI / 60);
    body.roll(Math.PI / 60);
  }

  return world;
}
