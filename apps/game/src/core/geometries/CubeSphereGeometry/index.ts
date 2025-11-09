import * as THREE from "three";
import FaceGeometry from "./FaceGeometry";
import { BufferGeometryUtils } from "three/examples/jsm/Addons.js";
import Patch from "./Patch";

type CubeSphereGeometryOptions = {
  radius: number;
  segments?: number;
  maxLevel: number;
  minLevel: number;
};

const dirs = [
  new THREE.Vector3(1, 0, 0),
  new THREE.Vector3(-1, 0, 0),
  new THREE.Vector3(0, 1, 0),
  new THREE.Vector3(0, -1, 0),
  new THREE.Vector3(0, 0, 1),
  new THREE.Vector3(0, 0, -1),
];

export default class CubeSphereGeometry extends THREE.BufferGeometry {
  radius: number;
  segments: number;
  maxLevel: number;
  minLevel: number;
  private patches: Patch[] = [];

  constructor({
    radius,
    segments = 16,
    maxLevel,
    minLevel,
  }: CubeSphereGeometryOptions) {
    super();
    this.radius = radius;
    this.segments = segments;
    this.maxLevel = maxLevel;
    this.minLevel = minLevel;
    this.initPatches();
    this.updateGeometry();
  }

  private initPatches() {
    for (const dir of dirs) {
      const patch = new Patch({
        maxLevel: this.maxLevel,
        minLevel: this.minLevel,
        geometry: new FaceGeometry({
          planeSize: this.radius * 2,
          projectionRadius: this.radius,
          segments: this.segments,
          dir,
        }),
      });

      this.patches.push(patch);

      patch.geometry.prepareGeometry(new THREE.Vector2(0, 0));
    }
  }

  updateGeometry() {
    const geometries = this.patches.flatMap((patch) => patch.getGeometries());

    const merged = BufferGeometryUtils.mergeGeometries(geometries, false);

    merged.computeVertexNormals();
    merged.computeBoundingSphere();

    this.dispose();

    this.attributes = merged.attributes;
    this.index = merged.index;
    this.boundingSphere = merged.boundingSphere;

    this.computeVertexNormals();
  }

  updateGeometryIdle() {
    const geometries = this.patches.flatMap((patch) => patch.getGeometries());

    // Step 1: Merge geometries when idle
    requestIdleCallback(() => {
      const merged = BufferGeometryUtils.mergeGeometries(geometries, false);

      // Step 2: Compute vertex normals when idle
      requestIdleCallback(() => {
        merged.computeVertexNormals();

        // Step 3: Compute bounding sphere when idle
        requestIdleCallback(() => {
          merged.computeBoundingSphere();

          // Step 4: Apply to this geometry when idle
          requestIdleCallback(() => {
            this.dispose();

            this.attributes = merged.attributes;
            this.index = merged.index;
            this.boundingSphere = merged.boundingSphere;

            // Step 5: Optional compute normals again
            requestIdleCallback(() => {
              this.computeVertexNormals();
            });
          });
        });
      });
    });
  }
}
