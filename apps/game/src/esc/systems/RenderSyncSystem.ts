import { defineQuery } from "bitecs";
import {
  ViewRef,
  ViewArrayType,
  missileViews,
  shipViews,
} from "../components/ViewRef";
import {
  PhysicsArrayType,
  PhysicsHandle,
  bodies,
  missileBodies,
} from "../components/PhysicsHandle";

const renderQuery = defineQuery([ViewRef, PhysicsHandle]);

export function RenderSyncSystem(world: any, delta: number) {
  const entities = renderQuery(world);

  for (const eid of entities) {
    const viewArray =
      PhysicsHandle.arrayType[eid] === ViewArrayType.Ship
        ? shipViews
        : missileViews;
    const view = viewArray[ViewRef.id[eid]];

    const bodyArray =
      PhysicsHandle.arrayType[eid] === PhysicsArrayType.Ship
        ? bodies
        : missileBodies;
    const body = bodyArray[PhysicsHandle.id[eid]];

    if (!view || !body) continue;

    view.mesh.position.copy(body.body.position as any);
    view.mesh.quaternion.copy(body.body.quaternion as any);

    view?.update(delta);
  }

  return world;
}
