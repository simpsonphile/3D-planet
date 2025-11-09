import { noiseGLSL } from "../../core/shaders/noiseShaders";

export const cloudsVertexShaderCommon = /* glsl */ `
    varying vec3 vPosition;
    varying vec3 vWorldPosition;
    varying vec3 vWorldNormal;
`;

export const cloudsVertexShader = /* glsl */ `
        vPosition = position;
        vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
        vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);

`;

export const cloudsFragmentShaderCommon = /* glsl */ `
    uniform uint seed;
    uniform float time;
    uniform vec3 meshWorldPosition;
    uniform vec3 sunPosition;
    uniform float baseRadius;
    uniform float densityEdge1;
    uniform float densityEdge2;

    varying vec3 vPosition;
    varying vec3 vWorldNormal;
    varying vec3 vWorldPosition;

    ${noiseGLSL}


    // Simple spherical UV
    vec2 sphericalUV(vec3 dir) {
        float u = atan(dir.z, dir.x) / (2.0 * 3.14159265) + 0.5;
        float v = asin(dir.y) / 3.14159265 + 0.5;
        return vec2(u, v);
    }


    float getCloudsDensity(vec3 p) {
        vec3 dir = normalize(vec3(-1.0,0.0,0.0));
        return fbm(p * 0.0005 + time * 0.1 * dir, seed);
    }


    float gauss(float x, float mu, float sigma) {
    float d = (x - mu) / sigma;
    return exp(-0.5 * d * d);
}

float getCloudiness(float latDeg) {
    float x = abs(latDeg);

    // Basis peaks (all produce values in [0,1])
    float equator = gauss(x, 0.0, 12.0);   // strong near 0°
    float subtrop  = gauss(x, 25.0, 6.0);  // centered on subtropics (we invert this)
    float polar    = gauss(x, 60.0, 15.0); // polar/subpolar rise

    // Weights MUST sum to 1.0 -> guarantees combined in [0,1].
    const float w_eq  = 0.60;
    const float w_sub = 0.35;
    const float w_pol = 0.05;
    // sanity: w_eq + w_sub + w_pol == 1.0

    // subtropics reduce cloudiness so use (1 - subtrop)
    float combined = w_eq * equator + w_sub * (1.0 - subtrop) + w_pol * polar;

    // map combined [0,1] -> cloudiness [0.3, 1.0]
    return mix(0.3, 1.0, combined);
}`;

export const cloudsFragmentShader = /* glsl */ ` 
    vec3 fragToSun = normalize(sunPosition - vWorldPosition);
    float cloudiness = getCloudiness(degrees(vWorldNormal.y));
    float sunDot = dot(vWorldNormal, fragToSun);
    vec2 uv = sphericalUV(vWorldNormal);


    float density = getCloudsDensity(vWorldPosition);
    density = smoothstep(0.5, 1.0, density);
    density = density * cloudiness;

    vec3 cloudColor = vec3(1.0);

    gl_FragColor = vec4(cloudColor, density);
    // gl_FragColor = vec4(vec3(cloudiness), 1.0);
`;

export const cloudsFragmentShaderComplete = /* glsl */ `
    ${cloudsFragmentShaderCommon}
    
    void main () {
        ${cloudsFragmentShader}
    }

`;
