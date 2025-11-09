import type { IShipView } from "./IShipView";
import ModelWrapper from "../ModelWrapper";
import * as THREE from "three";
import ShipExhaustView from "./ShipExhaustView";

export default class SpaceFighterNovaView
  extends ModelWrapper
  implements IShipView
{
  private lasers: THREE.Object3D[] = [];

  exhaustView: ShipExhaustView;

  constructor() {
    super("spaceFighterNova");

    this.exhaustView = new ShipExhaustView(this.mesh, "Exhaust");

    this.mesh.traverse((child) => {
      if (child.name.includes("Laser")) this.lasers.push(child);
    });
  }

  getLaserPositions(): THREE.Vector3[] {
    return this.lasers.map((laser) => {
      const position = new THREE.Vector3();
      laser.getWorldPosition(position);
      return position;
    });
  }

  update() {
    this.exhaustView.update();
  }
}
