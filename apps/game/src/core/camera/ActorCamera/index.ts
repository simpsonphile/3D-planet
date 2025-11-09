import * as THREE from "three";
import Camera from "../Camera";

import CAMERA_CONFIG from "./config";

type CameraMode = keyof (typeof CAMERA_CONFIG)["modes"];

type CameraProps = {
  near: number;
  far: number;

  onSwitchMode?: (newMode: CameraMode) => void;
};

class ActorCamera extends Camera {
  notCollidingTime: number;
  targetFov: number;
  currentOffset: THREE.Vector3;

  yaw: number;
  pitch: number;
  roll: number;

  rotationQuat: THREE.Quaternion;
  targetRoll: number;
  pitchQuat: THREE.Quaternion;
  yawQuat: THREE.Quaternion;
  rollQuat: THREE.Quaternion;
  mouseSensitivity: number;
  onSwitchMode?: (newMode: CameraMode) => void;
  isSprinting: boolean;
  mode: CameraMode;
  target?: THREE.Object3D;

  constructor({ near, far, onSwitchMode }: CameraProps) {
    const fov = CAMERA_CONFIG.modes["third-person"].fov;
    super(fov, near, far);
    this.notCollidingTime = 0;
    this.targetFov = fov;
    this.isSprinting = false;
    this.mode = "third-person";

    this.currentOffset = new THREE.Vector3();

    this.layers.enable(1);

    this.yaw = 0;
    this.pitch = 0;
    this.roll = 0;

    this.rotationQuat = new THREE.Quaternion();
    this.targetRoll = 0;
    this.pitchQuat = new THREE.Quaternion();
    this.yawQuat = new THREE.Quaternion();
    this.rollQuat = new THREE.Quaternion();
    this.mouseSensitivity = 0.002;

    this.onSwitchMode = onSwitchMode;
  }

  setOnSwitchMode(onSwitchMode: (newMode: CameraMode) => void) {
    this.onSwitchMode = onSwitchMode;
  }

  setTarget(target: THREE.Object3D) {
    this.target = target;
  }

  setFovFromFactor(factor: number) {
    factor = Math.max(Math.min(factor, 1), 0);
    this.targetFov = 75 + factor * (100 - 75);
  }

  getCurrentModeConfig() {
    return CAMERA_CONFIG.modes[this.mode];
  }

  startUpdating() {
    window.deltaUpdater.add(this.update.bind(this));
  }

  updateTargetFov() {
    const config = this.getCurrentModeConfig();
    this.targetFov = this.isSprinting ? config.sprintFov : config.fov;
  }

  switchMode(newMode: CameraMode) {
    if (!CAMERA_CONFIG.POSSIBLE_MODES.includes(newMode)) {
      throw Error(`no such actor camera mode: ${newMode}`);
    }

    this.mode = newMode;

    // onSwitchMode(newMode)
    // hide only head
    // this.target.visible = newMode !== "first-person";
    this.onSwitchMode?.(newMode);

    this.updateTargetFov();
  }

  setSprinting(isSprinting: boolean) {
    this.isSprinting = isSprinting;
    this.updateTargetFov();
  }

  rebuildRotationQuatFromYawPitchRoll() {
    this.yawQuat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw);

    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.yawQuat);
    this.pitchQuat.setFromAxisAngle(right, this.pitch);

    const forward = new THREE.Vector3(0, 0, -1)
      .applyQuaternion(this.yawQuat)
      .applyQuaternion(this.pitchQuat);
    this.rollQuat.setFromAxisAngle(forward, this.roll);

    this.rotationQuat
      .copy(this.yawQuat)
      .multiply(this.pitchQuat)
      .multiply(this.rollQuat);
  }

  updateCameraRotation(deltaX: number, deltaY: number) {
    const yaw = -deltaX * this.mouseSensitivity;
    const pitch = -deltaY * this.mouseSensitivity;

    this.yawQuat.setFromAxisAngle(
      new THREE.Vector3(0, 1, 0).applyQuaternion(this.rotationQuat),
      yaw
    );
    this.pitchQuat.setFromAxisAngle(
      new THREE.Vector3(1, 0, 0).applyQuaternion(this.rotationQuat),
      pitch
    );

    this.rotationQuat.premultiply(this.yawQuat);
    this.rotationQuat.premultiply(this.pitchQuat);
  }

  applyRoll(increment: number) {
    this.rollQuat.setFromAxisAngle(
      new THREE.Vector3(0, 0, -1).applyQuaternion(this.rotationQuat),
      increment
    );
    this.rotationQuat.premultiply(this.rollQuat);
  }

  getOffset() {
    const config = this.getCurrentModeConfig();
    switch (this.mode) {
      case "third-person":
        return config.offset.clone().applyQuaternion(this.quaternion);
      case "first-person":
        return config.offset.clone().applyQuaternion(this.quaternion);
      case "top-down":
        return config.offset.clone();
      default:
        return new THREE.Vector3();
    }
  }

  getBasePosition() {
    if (!this.target) return new THREE.Vector3();
    const playerPos = this.target.position.clone();
    if (this.mode === "first-person") {
      return playerPos.add(new THREE.Vector3(0, 1.6, 0));
    }
    return playerPos;
  }

  updateCameraPosition(deltaTime: number) {
    const desired = this.getBasePosition().add(this.getOffset());
    const isColliding = false;
    const adjusted = desired;
    // const { position: adjusted, isColliding } =
    //   this.collisionController.getAdjustedCameraPosition(desired);

    if (isColliding) {
      this.notCollidingTime = 0;
    } else {
      this.notCollidingTime = (this.notCollidingTime || 0) + deltaTime;
    }

    const multiplier = Math.min(
      CAMERA_CONFIG.MAX_LERP_SPEED_MULTIPLIER,
      1 +
        (this.notCollidingTime / CAMERA_CONFIG.LERP_RAMP_SPEED) *
          (CAMERA_CONFIG.MAX_LERP_SPEED_MULTIPLIER - 1)
    );
    const lerpSpeed = CAMERA_CONFIG.OFFSET_LERP_SPEED * multiplier;

    this.position.lerp(adjusted, 1 - Math.exp(-lerpSpeed * deltaTime));
  }

  update(deltaTime: number) {
    this.quaternion.slerp(
      this.rotationQuat,
      1 - Math.exp(-CAMERA_CONFIG.CAMERA_ROTATION_LAG_SPEED * deltaTime)
    );

    if (this.fov !== this.targetFov) {
      this.fov +=
        (this.targetFov - this.fov) *
        (1 - Math.exp(-CAMERA_CONFIG.FOV_LAG_SPEED * deltaTime));
      this.updateProjectionMatrix();
    }

    this.updateCameraPosition(deltaTime);
  }
}

export default ActorCamera;
