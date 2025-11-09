import { defineComponent, Types } from "bitecs";

export const ShipInput = defineComponent({
  thrust: Types.f32,
  pitchUp: Types.f32, // tilt nose up
  pitchDown: Types.f32, // tilt nose down
  yawLeft: Types.f32, // turn nose left
  yawRight: Types.f32, // turn nose right
  rollLeft: Types.f32, // optional, roll wings left
  rollRight: Types.f32, // optional, roll wings right
  brake: Types.f32, // slow down / stop

  shoot: Types.f32,
});
