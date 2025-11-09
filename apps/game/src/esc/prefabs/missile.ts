import { addEntity, addComponent } from "bitecs";
import ProjectileBody from "@game/physics/bodies/ProjectileBody";

import { world } from "../World";
import { ViewRef, missileViews, ViewArrayType } from "../components/ViewRef";
import * as THREE from "three";
import * as CANNON from "cannon";
import { MissileTag } from "../components/MissileTag";
import {
  PhysicsArrayType,
  PhysicsHandle,
  missileBodies,
} from "../components/PhysicsHandle";
import LaserBoltView from "@game/views/LaserBoltView";

export function createMissile(
  position: THREE.Vector3,
  direction: THREE.Vector3
) {
  const eid = addEntity(world);

  const body = new ProjectileBody();
  body.body.position.set(position.x, position.y, position.z);
  const up = new THREE.Vector3(0, 0, -1);
  const quat = new THREE.Quaternion().setFromUnitVectors(up, direction);
  body.body.quaternion.set(quat.x, quat.y, quat.z, quat.w);

  const bodyIndex = missileBodies.push(body) - 1;

  addComponent(world, PhysicsHandle, eid);
  PhysicsHandle.id[eid] = bodyIndex;
  PhysicsHandle.arrayType[eid] = PhysicsArrayType.Missile;

  window.physicsWorld.add(body.body);

  const view = new LaserBoltView();
  view.mesh.position.copy(position);
  view.mesh.quaternion.copy(quat);
  window.scene.scene.add(view.mesh);
  const viewIndex = missileViews.push(view) - 1;

  addComponent(world, ViewRef, eid);
  ViewRef.id[eid] = viewIndex;
  ViewRef.arrayType[eid] = ViewArrayType.Missile;

  // body.applyForwardForce(500);

  // add slight angular spread
  const spread = 0.005;
  direction.x += (Math.random() - 0.5) * spread;
  direction.y += (Math.random() - 0.5) * spread;
  direction.z += (Math.random() - 0.5) * spread;

  const speed = 1000 * (0.9 + Math.random() * 0.2); // 10% variation

  body.setVelocity(
    new CANNON.Vec3(direction.x, direction.y, direction.z),
    speed
  );

  addComponent(world, MissileTag, eid);

  return eid;
}
