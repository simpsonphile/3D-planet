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
    this.preallocateVertexBuffer();
    this.updateGeometry();

    // this.preallocateIndexBuffer();
  }

  preallocateVertexBuffer() {
    const maxVertices = this.calculateMaxVertices();
    console.log(maxVertices);
    const positions = new Float32Array(maxVertices * 3);

    for (let i = 0; i < positions.length; i++) {
      positions[i] = -987;
    }

    this.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    this.attributes.position.setUsage(THREE.DynamicDrawUsage);
    this.index?.setUsage(THREE.DynamicDrawUsage);
  }

  calculateMaxVertices() {
    return 6 * 4 ** this.maxLevel * (this.segments + 1) ** 2;
  }

  private initPatches() {
    for (const dir of dirs) {
      const patch = new Patch({
        maxLevel: this.maxLevel,
        minLevel: this.minLevel,
        order: dirs.indexOf(dir),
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

  smallTest(indices: Uint32Array) {
    if (!this.index) return;
    for (let i = 0; i < indices.length; i++) {
      const indi = indices[i];
      const x = this.attributes.position.array[indi * 3];
      const y = this.attributes.position.array[indi * 3 + 1];
      const z = this.attributes.position.array[indi * 3 + 2];

      // console.log("index:", i);

      console.log(x, y, z);

      if (x === -987 || y === -987 || z === -987) {
        console.log("ERROR: -987 found in position attribute at index ", i);
      }
    }

    console.log(this.index?.array.constructor.name); // Uint16Array or Uint32Array?
    console.log(this.attributes.position.count);
  }

  updateGeometry() {
    if (!this.attributes.position) return;
    const positions = this.attributes.position as THREE.BufferAttribute;

    const activePatches = this.patches.flatMap((patch) =>
      patch.getActivePatches()
    );

    const totalIndices = activePatches.reduce(
      (sum, patch) => sum + patch.geometry.index!.count,
      0
    );

    const indices = new Uint32Array(totalIndices);

    let indexOffset = 0;

    const vertexPerPatch = (this.segments + 1) ** 2;

    for (const patch of activePatches) {
      // if (!patch.needsUpdate) continue;
      const vertexOffset = patch.globalOrder * vertexPerPatch;

      console.log(patch.globalOrder);

      positions.set(patch.geometry.attributes.position.array, vertexOffset * 3);

      const patchIndices = patch.geometry.index?.array.map(
        (i) => i + vertexOffset
      );

      // patch.geometry.index?.array.forEach((x, i) => {
      //   console.log("i:", i);
      //   console.log(
      //     "original",
      //     patch.geometry.attributes.position.array[x * 3],
      //     patch.geometry.attributes.position.array[x * 3 + 1],
      //     patch.geometry.attributes.position.array[x * 3 + 2]
      //   );
      //   console.log(
      //     "new",
      //     positions.array[(x + vertexOffset) * 3],
      //     positions.array[(x + vertexOffset) * 3 + 1],
      //     positions.array[(x + vertexOffset) * 3 + 2]
      //   );
      // });

      patch.needsUpdate = false;

      if (!patchIndices) continue;

      indices.set(patchIndices, indexOffset);

      indexOffset += patchIndices.length;
    }

    this.dispose();

    this.setIndex(new THREE.BufferAttribute(indices, 1));
    positions.needsUpdate = true;
    this.setDrawRange(0, indices.length);
    this.index!.needsUpdate = true;
    this.computeVertexNormals();
    this.computeBoundingBox();
    this.computeBoundingSphere();

    // console.log(this.index, this.attributes.position);

    console.log("Index count:", this.index!.count, "Expected:", totalIndices);

    // this.testRandomIndicesUpdate();

    this.smallTest(indices);
  }

  // testRandomIndicesUpdate() {
  //   if (!this.attributes.position) return;

  //   const positions = this.attributes.position as THREE.BufferAttribute;
  //   const vertexCount = positions.count; // total number of vertices

  //   // Let's generate a random triangle soup
  //   const triangleCount = Math.floor(vertexCount / 3); // number of triangles
  //   const totalIndices = triangleCount * 3;

  //   const randomIndices = new Uint32Array(totalIndices);

  //   for (let i = 0; i < totalIndices; i++) {
  //     // pick a random vertex from the valid range
  //     randomIndices[i] = Math.floor(Math.random() * vertexCount);
  //   }

  //   // Apply new indices
  //   this.setIndex(new THREE.BufferAttribute(randomIndices, 1));
  //   this.setDrawRange(0, randomIndices.length);
  //   this.index!.needsUpdate = true;

  //   // Force geometry update
  //   positions.needsUpdate = true;
  //   this.computeBoundingSphere();
  //   this.computeBoundingBox();
  //   this.computeVertexNormals();

  //   console.log("Random indices applied:", randomIndices);
  // }
}
