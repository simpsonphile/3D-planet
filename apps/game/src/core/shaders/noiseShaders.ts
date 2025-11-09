export const noiseGLSL = /* glsl */ `
//
// Simple hash and noise functions
//
float hash(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
}

uint hash_u32(uint x) {
    x ^= x >> 16;
    x *= 0x7feb352du;
    x ^= x >> 15;
    x *= 0x846ca68bu;
    x ^= x >> 16;
    return x;
}

float hash3(vec3 p, uint seed) {
    ivec3 ip = ivec3(floor(p));  // integer grid coordinates

    uint h = seed;
    h = hash_u32(h ^ uint(ip.x));
    h = hash_u32(h ^ uint(ip.y));
    h = hash_u32(h ^ uint(ip.z));

    return float(h) * (1.0 / 4294967295.0);
}

float noise(vec3 p, uint seed) {
  vec3 i = floor(p);
  vec3 f = fract(p);

  // 8 corners
  float n000 = hash3(i + vec3(0.0, 0.0, 0.0), seed);
  float n100 = hash3(i + vec3(1.0, 0.0, 0.0), seed);
  float n010 = hash3(i + vec3(0.0, 1.0, 0.0), seed);
  float n110 = hash3(i + vec3(1.0, 1.0, 0.0), seed);
  float n001 = hash3(i + vec3(0.0, 0.0, 1.0), seed);
  float n101 = hash3(i + vec3(1.0, 0.0, 1.0), seed);
  float n011 = hash3(i + vec3(0.0, 1.0, 1.0), seed);
  float n111 = hash3(i + vec3(1.0, 1.0, 1.0), seed);

  vec3 u = f * f * (3.0 - 2.0 * f);

  return mix(
    mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
    mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
    u.z
  );
}

//
// Fractal Brownian Motion
//
float fbm(vec3 p, uint seed) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;

  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p * frequency, seed);
    frequency *= 2.0;
    amplitude *= 0.5;
  }
  return value;
}


float fbm(vec3 p) {
  return fbm(p, 1u);
}

//
// Ridged Noise (good for mountains)
//
float ridged(vec3 p, uint seed) {
  return 1.0 - abs(noise(p, seed) * 2.0 - 1.0);
}

float ridged(vec3 p) {
  return ridged(p, 1u);
}
`;
