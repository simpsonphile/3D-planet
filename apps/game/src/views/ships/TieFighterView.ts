import type { IShipView } from "./IShipView";
import ModelWrapper from "../ModelWrapper";
import * as THREE from "three";

export default class TieFighterView extends ModelWrapper implements IShipView {
  constructor() {
    super("tieFighter");
  }

  getExhaustMaterial() {
    return new THREE.Material() as THREE.Material & {
      emissiveIntensity: number;
    };
  }

  getLaserPositions(): THREE.Vector3[] {
    return [];
  }
}
