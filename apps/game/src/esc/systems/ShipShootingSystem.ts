import { defineQuery } from "bitecs";
import { ShipInput } from "../components/ShipInput";
import { PhysicsHandle, bodies } from "../components/PhysicsHandle";
import { createMissile } from "../prefabs/missile";
import * as CANNON from "cannon";
import * as THREE from "three";
import { ViewRef, shipViews } from "../components/ViewRef";
import type { IShipView } from "@game/views/ships/IShipView";

const shootQuery = defineQuery([ShipInput, PhysicsHandle]);

export const ShipShootingSystem = (world: any, delta: number) => {
  const eids = shootQuery(world);

  for (const eid of eids) {
    if (ShipInput.shoot[eid]) {
      const body = bodies[PhysicsHandle.id[eid]].body as CANNON.Body;
      const view = shipViews[ViewRef.id[eid]] as IShipView;

      const laserPositions = view.getLaserPositions();
      const position =
        laserPositions[(laserPositions.length * Math.random()) | 0].clone();

      // forward in world space
      const direction = new THREE.Vector3(0, 0, -1);
      const quat = new THREE.Quaternion(
        body.quaternion.x,
        body.quaternion.y,
        body.quaternion.z,
        body.quaternion.w
      );
      direction.applyQuaternion(quat).normalize();

      createMissile(position, direction);
    }
  }

  return world;
};
