import * as THREE from "three";

const CAMERA_CONFIG = {
  POSSIBLE_MODES: ["third-person", "first-person", "top-down"],

  CAMERA_ROTATION_LAG_SPEED: 7.5,

  FOV_LAG_SPEED: 10,

  OFFSET_LERP_SPEED: 10,

  MAX_LERP_SPEED_MULTIPLIER: 10,

  LERP_RAMP_SPEED: 1.0,

  modes: {
    "third-person": {
      offset: new THREE.Vector3(0, 7, 20),
      fov: 75,
      sprintFov: 90,
      pitchLimits: {
        min: THREE.MathUtils.degToRad(-90),
        max: THREE.MathUtils.degToRad(90),
      },
    },
    "first-person": {
      offset: new THREE.Vector3(0, 0, 0),
      fov: 60,
      sprintFov: 90,
      pitchLimits: {
        min: THREE.MathUtils.degToRad(-90),
        max: THREE.MathUtils.degToRad(30),
      },
    },
    "top-down": {
      offset: new THREE.Vector3(0, 3.5, 0),
      fov: 75,
      sprintFov: 90,
      pitchLimits: {
        min: THREE.MathUtils.degToRad(-90),
        max: THREE.MathUtils.degToRad(0),
      },
    },
  },
};

export default CAMERA_CONFIG;
