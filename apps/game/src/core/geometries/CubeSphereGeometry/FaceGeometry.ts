import * as THREE from "three";

type FaceGeometryOptions = {
  projectionRadius: number;
  planeSize: number;
  segments: number;
  dir: THREE.Vector3;
};

export default class FaceGeometry extends THREE.BufferGeometry {
  dir: THREE.Vector3;
  planeSize: number;
  projectionRadius: number;
  segments: number;
  localPositions: THREE.BufferAttribute;

  constructor({
    planeSize,
    segments,
    dir,
    projectionRadius,
  }: FaceGeometryOptions) {
    super();
    this.dir = dir;
    this.planeSize = planeSize;
    this.projectionRadius = projectionRadius;
    this.segments = segments;

    this.copy(
      new THREE.PlaneGeometry(
        this.planeSize,
        this.planeSize,
        this.segments,
        this.segments
      )
    );

    this.localPositions = new THREE.BufferAttribute(
      this.attributes.position.array.slice(),
      3
    );

    this.setRandomColor();
  }

  setRandomColor() {
    // --- ONE RANDOM COLOR for entire face ---
    const color = new THREE.Color(Math.random(), Math.random(), Math.random());
    const count = this.attributes.position.count;
    const colorArray = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      colorArray[i * 3 + 0] = color.r;
      colorArray[i * 3 + 1] = color.g;
      colorArray[i * 3 + 2] = color.b;
    }

    this.setAttribute("color", new THREE.BufferAttribute(colorArray, 3));
  }

  prepareGeometry(offset: THREE.Vector2) {
    const v = new THREE.Vector3();

    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      this.dir.clone().normalize()
    );

    const pos = this.localPositions;

    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      v.x += offset.x;
      v.y += offset.y;
      v.applyQuaternion(q); // orient face
      v.add(this.dir.clone().normalize().multiplyScalar(this.projectionRadius));

      v.normalize().multiplyScalar(this.projectionRadius); // project to sphere

      this.attributes.position.setXYZ(i, v.x, v.y, v.z);
    }

    this.attributes.position.needsUpdate = true;

    this.computeVertexNormals();
    this.computeBoundingSphere();
  }
}
