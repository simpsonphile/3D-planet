import { noiseGLSL } from "../../core/shaders/noiseShaders";

export const cloudsVertexShaderCommon = /* glsl */ `
    varying vec3 vPosition;
    varying vec3 vWorldPosition;
`;

export const cloudsVertexShader = /* glsl */ `
        vPosition = position;
        vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;

`;

export const cloudsFragmentShaderCommon = /* glsl */ `
    uniform uint seed;
    uniform float time;
    uniform vec3 meshWorldPosition;
    uniform vec3 sunPosition;

    varying vec3 vPosition;
    varying vec3 vWorldPosition;

    ${noiseGLSL}
`;

export const cloudsDensityFunction = /* glsl */ `
    float getCloudsDensity (vec3 vPosition, float time) {
        float threshold = 0.5;

        float offset = time * 1.0;

        vec3 finalPosition = vec3(
            vPosition.x + offset * 30.0,
            vPosition.y + offset * 20.0,
            vPosition.z + offset * 10.0
        );

        float cloudNoise = fbm(finalPosition * 0.002, seed);

        float cloudsDensity = smoothstep(threshold, 1.0, cloudNoise);

        return cloudsDensity;
    }
`;

export const cloudsFragmentShader = /* glsl */ ` 
    vec3 fragToSun = normalize(sunPosition - vWorldPosition);
    float sunDot = dot(normalize(vWorldPosition - meshWorldPosition), fragToSun); // cosine between surface normal and sun
    float visibility = smoothstep(-0.6, 0.2, sunDot);

    gl_FragColor = vec4(vec3(1.0), getCloudsDensity(vPosition, time) * visibility);
    // gl_FragColor = vec4(vec3(1.0), getCloudsDensity(vPosition, time));
`;

export const cloudsFragmentShaderComplete = /* glsl */ `
    ${cloudsFragmentShaderCommon}
    ${cloudsDensityFunction}

    void main () {
        ${cloudsFragmentShader}
    }

`;
