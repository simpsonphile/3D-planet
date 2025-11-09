import { addComponent, addEntity, defineQuery } from "bitecs";
import { world } from "../World";
import { ViewArrayType, ViewRef, shipViews } from "../components/ViewRef";
import BasicShipBody from "@game/physics/bodies/BasicShipBody";
import {
  PhysicsArrayType,
  PhysicsHandle,
  bodies,
} from "../components/PhysicsHandle";
import TieFighterView from "@game/views/ships/TieFighterView";
import * as THREE from "three";
import { AISHip } from "../components/AIShip";
import { Target } from "../components/Target";
import { ShipTag } from "../components/ShipTag";
import { PlayerTag } from "../components/PlayerTag";

const playerQuery = defineQuery([PhysicsHandle, ShipTag, PlayerTag]);

export function createEnemy(
  startingPosition: {
    x: number;
    y: number;
    z: number;
  },
  startingRotation: THREE.Euler
) {
  // 1. create entity
  const eid = addEntity(world);

  // 2. create the visual instance
  const view = new TieFighterView();
  window.scene.scene.add(view.mesh);

  // 3. store it in the views array
  const viewIndex = shipViews.push(view) - 1;

  // 4. attach ViewRef component
  addComponent(world, ViewRef, eid);
  ViewRef.id[eid] = viewIndex;
  ViewRef.arrayType[eid] = ViewArrayType.Ship;

  // --- physics ---
  const body = new BasicShipBody();
  body.body.position.set(
    startingPosition.x,
    startingPosition.y,
    startingPosition.z
  );
  body.body.quaternion.setFromEuler(
    startingRotation.x,
    startingRotation.y,
    startingRotation.z
  );
  const bodyIndex = bodies.push(body) - 1;
  addComponent(world, PhysicsHandle, eid);
  PhysicsHandle.id[eid] = bodyIndex;
  PhysicsHandle.arrayType[eid] = PhysicsArrayType.Ship;

  window.physicsWorld.add(body.body);

  // --- AI ---
  addComponent(world, AISHip, eid);
  AISHip.state[eid] = 0; // idle

  addComponent(world, Target, eid);

  const playerEids = playerQuery(world);

  Target.id[eid] = playerEids[0];

  addComponent(world, ShipTag, eid);

  return eid;
}
