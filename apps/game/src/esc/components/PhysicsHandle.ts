import type BasicShipBody from "@game/physics/bodies/BasicShipBody";
import type ProjectileBody from "@game/physics/bodies/ProjectileBody";
import { defineComponent, Types } from "bitecs";

export enum PhysicsArrayType {
  Ship = 0,
  Missile = 1,
  // add other types if needed
}

/**
 * Stores an index into the global bodies array
 */
export const PhysicsHandle = defineComponent({
  id: Types.ui32,
  arrayType: Types.ui8, // 0 = bodies, 1 = missileBodies
});

export const bodies: BasicShipBody[] = [];
export const missileBodies: ProjectileBody[] = [];

export const bodiesStore = {
  [PhysicsArrayType.Ship]: bodies,
  [PhysicsArrayType.Missile]: missileBodies,
};
