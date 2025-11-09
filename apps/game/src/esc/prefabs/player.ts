import { addComponent, addEntity } from "bitecs";
import { world } from "../World";
import { ViewRef, shipViews, ViewArrayType } from "../components/ViewRef";
import SpaceFighterNovaView from "../../views/ships/SpaceFighterNovaView";
import BasicShipBody from "@game/physics/bodies/BasicShipBody";
import {
  PhysicsArrayType,
  PhysicsHandle,
  bodies,
} from "../components/PhysicsHandle";
import { PlayerTag } from "../components/PlayerTag";
import { ShipInput } from "../components/ShipInput";
import { ShipTag } from "../components/ShipTag";

export function createPlayer() {
  // 1. create entity
  const eid = addEntity(world);

  // 2. create the visual instance
  const playerView = new SpaceFighterNovaView();
  window.scene.scene.add(playerView.mesh);

  // 3. store it in the views array
  const viewIndex = shipViews.push(playerView) - 1;

  // 4. attach ViewRef component
  addComponent(world, ViewRef, eid);
  ViewRef.id[eid] = viewIndex;
  ViewRef.arrayType[eid] = ViewArrayType.Ship;

  // --- physics ---
  const playerBody = new BasicShipBody();
  const bodyIndex = bodies.push(playerBody) - 1;
  addComponent(world, PhysicsHandle, eid);
  addComponent(world, PlayerTag, eid);
  addComponent(world, ShipTag, eid);
  PhysicsHandle.id[eid] = bodyIndex;
  PhysicsHandle.arrayType[eid] = PhysicsArrayType.Ship;

  window.physicsWorld.add(playerBody.body);

  addComponent(world, ShipInput, eid);

  window.commandManager.addCommand(
    "movement",
    "thrust",
    window.keyConfig.get().movement.up,
    () => (ShipInput.thrust[eid] = 1),
    () => (ShipInput.thrust[eid] = 0)
  );
  window.commandManager.addCommand(
    "movement",
    "rollLeft",
    window.keyConfig.get().movement.left,
    () => (ShipInput.rollLeft[eid] = 1),
    () => (ShipInput.rollLeft[eid] = 0)
  );
  window.commandManager.addCommand(
    "movement",
    "rollRight",
    window.keyConfig.get().movement.right,
    () => (ShipInput.rollRight[eid] = 1),
    () => (ShipInput.rollRight[eid] = 0)
  );

  window.commandManager.addCommand(
    "movement",
    "brake",
    window.keyConfig.get().movement.down,
    () => (ShipInput.brake[eid] = 1),
    () => (ShipInput.brake[eid] = 0)
  );

  window.commandManager.addCommand(
    "movement",
    "shoot",
    window.keyConfig.get().movement.shoot,
    () => (ShipInput.shoot[eid] = 1),
    () => (ShipInput.shoot[eid] = 0)
  );

  window.camera.setTarget(playerView.mesh);

  return eid;
}
