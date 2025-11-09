import * as CANNON from "cannon";
import * as THREE from "three";
import BasicBody from "./BasicBody";

type BasicShipBodyOptions = {
  mass?: number;
  maxSpeed?: number;
  damping?: number;
  position?: CANNON.Vec3;
  shape?: CANNON.Shape;
};

export default class BasicShipBody extends BasicBody {
  maxSpeed: number;
  rollQuat = new CANNON.Quaternion();

  constructor({
    mass = 1,
    maxSpeed = 100,
    damping = 0.1,
    position = new CANNON.Vec3(0, 0, 0),
    shape,
  }: BasicShipBodyOptions = {}) {
    const shipShape = shape || new CANNON.Box(new CANNON.Vec3(1, 0.5, 2));

    super(
      new CANNON.Body({
        mass,
        shape: shipShape,
        position,
      })
    );

    this.maxSpeed = maxSpeed;

    // linear and angular damping (friction in space)
    this.body.linearDamping = damping;
    this.body.angularDamping = damping;
  }

  /**
   * Apply a force in local forward direction
   */
  applyForwardForce(force: number) {
    const speed = this.body.velocity.length();
    // console.log(speed);
    if (speed > this.maxSpeed) return;

    const forward = new CANNON.Vec3(0, 0, -1); // local forward

    const worldForward = this.body.quaternion.vmult(forward);

    const forceVec = new CANNON.Vec3();
    worldForward.scale(force, forceVec);

    this.body.applyForce(forceVec, this.body.position);
  }

  brake(factor = 0.95, epsilon = 0.01) {
    const vel = this.body.velocity;
    vel.scale(factor, vel);

    // Stop completely if very slow
    if (vel.length() < epsilon) {
      vel.set(0, 0, 0);
    }
  }

  roll(radians: number) {
    const rollIncrement = new CANNON.Quaternion();
    // Z axis = forward in ship local space
    rollIncrement.setFromAxisAngle(new CANNON.Vec3(0, 0, -1), radians);

    // accumulate roll
    this.rollQuat = this.rollQuat.mult(rollIncrement);
    this.rollQuat.normalize();

    // Apply to body
    this.body.quaternion = this.body.quaternion.mult(rollIncrement);
    this.body.angularVelocity.set(0, 0, 0);
  }

  /**
   * Apply a torque to rotate ship
   */
  applyTorque(torque: CANNON.Vec3) {
    this.body.torque.vadd(torque, this.body.torque);
  }

  rotateTowards(targetDir: CANNON.Vec3, strength = 5) {
    const shipForward = this.body.quaternion.vmult(new CANNON.Vec3(0, 0, -1));

    // cross product → axis of rotation
    const torqueAxis = shipForward.cross(targetDir);

    // dot product → alignment factor
    const alignment = shipForward.dot(targetDir);

    // less torque if already aligned
    const torqueStrength = (1 - alignment) * strength;

    torqueAxis.scale(torqueStrength, torqueAxis);

    this.body.torque.vadd(torqueAxis, this.body.torque);
  }

  applyCorrectiveForce(factor = 0.9) {
    const forward = new CANNON.Vec3(0, 0, -1); // local forward
    const worldForward = this.body.quaternion.vmult(forward).unit();

    const currentVel = this.body.velocity.clone();
    const speed = currentVel.length();
    if (speed === 0) return;

    // Desired velocity along forward direction
    const desiredVel = worldForward.scale(speed);

    // Velocity difference
    const diff = desiredVel.vsub(currentVel);

    // Apply force to reduce difference
    // F = m * a => use factor * mass as simple scaling
    const correctiveForce = diff.scale(this.body.mass * factor);
    this.body.applyForce(correctiveForce, this.body.position);
  }

  getSpeed() {
    return this.body.velocity.length();
  }

  /**
   * Update function called every physics step
   */
  update() {
    this.applyCorrectiveForce();
  }

  /**
   * Set position (teleport)
   */
  setPosition(pos: CANNON.Vec3) {
    this.body.position.copy(pos);
    this.body.velocity.set(0, 0, 0);
  }

  /**
   * Set rotation from Euler or Quaternion
   */
  setQuaternion(quat: CANNON.Quaternion) {
    this.body.quaternion.copy(quat);
    this.body.angularVelocity.set(0, 0, 0);
  }

  setQuaternionLerp(targetQuat: CANNON.Quaternion, alpha: number) {
    // convert to Three for easy slerp
    const current = new THREE.Quaternion(
      this.body.quaternion.x,
      this.body.quaternion.y,
      this.body.quaternion.z,
      this.body.quaternion.w
    );

    current.slerp(
      new THREE.Quaternion(
        targetQuat.x,
        targetQuat.y,
        targetQuat.z,
        targetQuat.w
      ),
      alpha
    );

    this.body.quaternion.copy(
      new CANNON.Quaternion(current.x, current.y, current.z, current.w)
    );
    this.body.angularVelocity.set(0, 0, 0);
  }
}
