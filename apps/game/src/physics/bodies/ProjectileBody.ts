import * as CANNON from "cannon";
import BasicBody from "./BasicBody";

export default class ProjectileBody extends BasicBody {
  constructor() {
    super(new CANNON.Body({ mass: 1 }));

    this.body.linearDamping = 0.1;
    this.body.angularDamping = 0.1;
  }

  setVelocity(direction: CANNON.Vec3, speed: number) {
    const dir = direction.unit(); // make sure it's normalized
    this.body.velocity.set(dir.x * speed, dir.y * speed, dir.z * speed);
    this.body.wakeUp(); // ensure body is active
  }

  applyForwardForce(force: number) {
    const forward = new CANNON.Vec3(0, 0, -1); // local forward

    const worldForward = this.body.quaternion.vmult(forward);

    const forceVec = new CANNON.Vec3();
    worldForward.scale(force, forceVec);

    this.body.applyForce(forceVec, this.body.position);
  }

  setQuaternion(quat: CANNON.Quaternion) {
    this.body.quaternion.copy(quat);
    this.body.angularVelocity.set(0, 0, 0);
  }

  setDirection(targetPos: CANNON.Vec3) {
    const dir = targetPos.vsub(this.body.position).unit();
    const quat = new CANNON.Quaternion();
    quat.setFromVectors(new CANNON.Vec3(0, 0, -1), dir);
    this.setQuaternion(quat);
  }

  update() {}
}
