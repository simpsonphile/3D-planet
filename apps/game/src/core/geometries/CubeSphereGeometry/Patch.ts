import FaceGeometry from "./FaceGeometry";
import * as THREE from "three";

type PatchOptions = {
  geometry: FaceGeometry;
  level?: number;
  order: number;
  maxLevel: number;
  minLevel: number;
  parent?: Patch | null;
  offset?: THREE.Vector2;
};

export default class Patch {
  geometry: FaceGeometry;
  level: number;
  order: number;
  maxLevel: number;
  minLevel: number;
  children: Patch[] = [];
  parent: Patch | null = null;
  offset: THREE.Vector2;
  needsUpdate: boolean;
  globalOrder: number;

  isLeaf: boolean;
  isAlwaysLeaf: boolean;
  isAlwaysBranch: boolean;
  isDisabled: boolean = false;

  constructor({
    geometry,
    level = 0,
    order,

    maxLevel,
    minLevel,
    parent = null,
    offset = new THREE.Vector2(0, 0),
  }: PatchOptions) {
    this.geometry = geometry;
    this.level = level;
    this.order = order;
    this.maxLevel = maxLevel;
    this.minLevel = minLevel;
    this.parent = parent;
    this.offset = offset;
    this.needsUpdate = true;

    this.isLeaf = true;

    this.isAlwaysLeaf = level >= maxLevel;

    this.isAlwaysBranch = level < minLevel;

    this.globalOrder = this.calcGlobalOrder();

    if (this.isAlwaysBranch && !this.isAlwaysLeaf) {
      this.generateChildren();
    }
  }

  calcGlobalOrder() {
    // make orders array filled with 0
    const orders = new Array(this.maxLevel + 1).fill(0);
    orders[this.level] = this.order;

    // retrive orders from parents
    let current: Patch | null = this.parent;
    while (current) {
      orders[current.level] = current.order;
      current = current.parent;
    }

    // calculate global order
    let globalOrder = 0;
    for (let i = 0; i < orders.length; i++) {
      globalOrder = globalOrder * 4 + orders[i];
    }

    return globalOrder;
  }

  getCenter(): THREE.Vector3 {
    const center = new THREE.Vector3(this.offset.x, this.offset.y, 0);

    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      this.geometry.dir.clone().normalize()
    );
    center.applyQuaternion(q);

    center.add(
      this.geometry.dir
        .clone()
        .normalize()
        .multiplyScalar(this.geometry.projectionRadius)
    );

    return center;
  }

  collapse() {
    if (this.isLeaf) return;
    this.needsUpdate = true;
    this.isLeaf = true;
  }

  subdivide() {
    if (!this.isLeaf) return;
    this.needsUpdate = true;
    this.isLeaf = false;
    this.parent?.subdivide();
    this.generateChildren();
  }

  setDisabled(state: boolean) {
    this.isDisabled = state;
  }

  generateChildren() {
    if (this.children.length > 0) return;

    const planeSize = this.geometry.planeSize / 2; // offset for child centers
    const half = planeSize / 2;

    const localOffsets = [
      new THREE.Vector2(-half, half), // top-left
      new THREE.Vector2(half, half), // top-right
      new THREE.Vector2(-half, -half), // bottom-left
      new THREE.Vector2(half, -half), // bottom-right
    ];

    for (const localOffset of localOffsets) {
      const offset = this.offset.clone().add(localOffset);
      const childGeo = new FaceGeometry({
        projectionRadius: this.geometry.projectionRadius,
        planeSize,
        segments: this.geometry.segments,
        dir: this.geometry.dir,
      });

      childGeo.prepareGeometry(offset);

      const childPatch = new Patch({
        geometry: childGeo,
        level: this.level + 1,
        order: localOffsets.indexOf(localOffset),
        maxLevel: this.maxLevel,
        minLevel: this.minLevel,
        parent: this,
        offset,
      });
      this.children.push(childPatch);
    }
  }

  getGeometries(): FaceGeometry[] {
    if (this.isAlwaysBranch)
      return this.children.flatMap((child) => child.getGeometries());

    if (this.isAlwaysLeaf || this.isLeaf) return [this.geometry];
    return this.children.flatMap((child) => child.getGeometries());
  }

  getActivePatches(): Patch[] {
    if (this.isAlwaysBranch)
      return this.children.flatMap((child) => child.getActivePatches());
    if (this.isAlwaysLeaf || this.isLeaf) return [this];
    return this.children.flatMap((child) => child.getActivePatches());
  }
}
