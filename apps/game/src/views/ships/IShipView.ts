import * as THREE from "three";
import type ShipExhaustView from "./ShipExhaustView";

export interface IShipView {
  exhaustView: ShipExhaustView;
  getLaserPositions(): THREE.Vector3[];
}
