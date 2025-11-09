import { defineQuery } from "bitecs";
import { PhysicsHandle, bodies } from "../components/PhysicsHandle";
import { ShipTag } from "../components/ShipTag";
import { shipViews, ViewRef } from "../components/ViewRef";

const shipQuery = defineQuery([PhysicsHandle, ShipTag]);

export const ShipExhaustSystem = (world: any, delta: number) => {
  const eids = shipQuery(world);

  for (const eid of eids) {
    const body = bodies[PhysicsHandle.id[eid]];
    const view = shipViews[ViewRef.id[eid]];

    // view.setExhaustIntensity(body.body.velocity.length() / body.maxSpeed);
  }
  return world;
};
