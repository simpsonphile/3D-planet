import type CubeSphereGeometry from "./indexNew";
import Patch from "./Patch";
import * as THREE from "three";

type LODOptions = {
  mesh: THREE.Mesh;
  patches: Patch[];
  levels: number[];
  geometry: CubeSphereGeometry;
};

export default class LOD {
  mesh: THREE.Mesh;
  patches: Patch[];
  levels: number[];
  geometry: CubeSphereGeometry;
  prevLevels: number[] = [];
  shouldUpdate: boolean = false;

  constructor({ mesh, patches, levels, geometry }: LODOptions) {
    this.patches = patches;
    this.mesh = mesh;
    this.levels = levels;
    this.geometry = geometry;

    window.deltaUpdater.add(this.update.bind(this));
  }

  getDistToPatch(patch: Patch) {
    const localPatchCenter = patch.getCenter();
    const worldPatchCenter = localPatchCenter
      .clone()
      .applyMatrix4(this.mesh.matrixWorld);
    const distToCenter = window.camera.position.distanceTo(worldPatchCenter);

    const patchRadius = patch.geometry.planeSize * 0.5;

    return Math.max(0, distToCenter - patchRadius);
  }

  magic(patch: Patch, level: number) {
    const dist = this.getDistToPatch(patch);

    if (dist < this.levels[level]) {
      if (patch.isLeaf) this.shouldUpdate = true;
      patch.subdivide();
    } else {
      if (!patch.isLeaf) this.shouldUpdate = true;
      patch.collapse();
    }

    const l = patch.children.length;

    for (let i = 0; i < l; i++) {
      const child = patch.children[i];
      this.magic(child, level + 1);
    }
  }

  update() {
    this.shouldUpdate = false;

    for (let i = 0; i < this.patches.length; i++) {
      const patch = this.patches[i];
      this.magic(patch, 0);
    }

    if (this.shouldUpdate) {
      this.geometry.updateGeometry();
    }
  }
}
