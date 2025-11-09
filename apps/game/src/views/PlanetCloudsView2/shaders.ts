import { noiseGLSL } from "../../core/shaders/noiseShaders";

export const cloudsVertexShader = /* glsl */ `
    varying vec2 vUv;

    void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
    }
`;

export const cloudsFragmentShaderCommon = /* glsl */ `
    uniform uint seed;
    uniform float time;

    uniform sampler3D perlinWorleyTex;

    uniform vec3 planetCenter;
    uniform float planetRadius;
    uniform float cloudInner;
    uniform float cloudOuter;

    uniform vec3 sunPosition;

    uniform float densityEdge1;
    uniform float densityEdge2;

    uniform mat4 projectionMatrixInverse;

    //three.js build in
    varying vec2 vUv;
    uniform mat4 projectionMatrix; 

    ${noiseGLSL}


    // vec3 cloudVolumeMin = planetCenter - vec3(cloudOuter);
    // vec3 cloudVolumeMax = planetCenter + vec3(cloudOuter);


    float getCloudsDensity(vec3 p) {
        vec3 dir = normalize(vec3(-1.0,0.0,0.0));
        // return fbm(p * 0.0005 + time * 0.1 * dir, seed);
        return fbm(p * 0.0005, seed);
    }


    // --------------------------
    // Convert UV to world ray
    // --------------------------
    // vec3 getRayDirection(vec2 uv) { // kinda works dont delete till not better 
    //     // NDC (-1..1)
    //     vec2 ndc = uv * 2.0 - 1.0;

    //     // From clip → view space
    //     vec4 clip = vec4(ndc, -1.0, 1.0);
    //     vec4 view = inverse(projectionMatrix) * clip;
    //     view.z = -1.0;
    //     view.w = 0.0;

    //     // From view → world space
    //     vec3 worldDir = normalize((inverse(viewMatrix) * view).xyz);
    //     return worldDir;
    // }

    vec3 getRayDirection(vec2 uv) {
        // NDC coordinates [-1, 1]
        vec2 ndc = uv * 2.0 - 1.0;

        // Clip space
        vec4 clip = vec4(ndc, -1.0, 1.0); // z = -1 near plane

        // View space
        vec4 view = projectionMatrixInverse * clip;
        view /= view.w; // important! perspective divide

        // Direction in world space
        vec3 worldDir = normalize((inverse(viewMatrix) * vec4(view.xyz, 0.0)).xyz);
        return worldDir;
    }

    // --- Ray-sphere intersection
    bool intersectSphere(vec3 ro, vec3 rd, float radius, out float tEntry, out float tExit){
        vec3 oc = ro - planetCenter;
        float b = dot(oc, rd);
        float c = dot(oc, oc) - radius*radius;
        float h = b*b - c;
        if(h < 0.0) return false;
        h = sqrt(h);
        tEntry = -b - h;
        tExit  = -b + h;
        return true;
    }


    float densityEval(vec3 p) {
        float cloudsMask = getCloudsDensity(p);
        cloudsMask = smoothstep(0.3, 1.0, cloudsMask);

        if (cloudsMask < 0.3) return 0.0;
        
        // vec3 texCoord = (p - cloudVolumeMin) / (cloudVolumeMax - cloudVolumeMin);
        // texCoord = clamp(texCoord, 0.0, 1.0);
        // float noise = texture(perlinWorleyTex, texCoord).r;
        
        
        float densityScale = 1.0;
        float density = cloudsMask * densityScale;
        return density;
    }
`;

export const cloudsFragmentShader = /* glsl */ ` 
    vec3 ro = cameraPosition;
    vec3 rd = getRayDirection(vUv);

    // --- Ray-sphere intersection for outer cloud shell ---
    float tStart, tExit;
    if(!intersectSphere(ro, rd, cloudOuter, tStart, tExit)) discard;
    tStart = max(tStart, 0.0);

    vec3 accColor = vec3(0.0,0.0,0.0);
    float accAlpha = 0.0;
    vec3 cloudCol = vec3(0.8, 0.8, 0.85); // cloud color


    float t = tStart;
    float stepSize = 0.0;
    for (int i = 0; i < 32; i++) {
        vec3 p = ro + rd * t;

        float d = length(p - planetCenter);

        
        if(d < planetRadius) break;
        
  
            
        
        float distToInner = max(d - cloudInner, 0.0);
        float distToOuter = max(cloudOuter - d, 0.0);
        stepSize = max(min(distToInner, distToOuter), 1.0);
        // stepSize = 10.0;

        if (d >= cloudInner && d <= cloudOuter) {
            // float density = densityEval(p);
            float density = 0.1;
            if (density > 0.0) {
                accColor += (1.0 - accAlpha) * cloudCol * density;
                accAlpha += (1.0 - accAlpha) * density;
                if (accAlpha > 0.95 || t > tExit) break;
            }
        }

        t += stepSize;
    }
    
    if (accAlpha < 0.1) discard; // more performant + gives some space
    gl_FragColor = vec4(accColor, accAlpha);
`;

export const cloudsFragmentShaderComplete = /* glsl */ `
    ${cloudsFragmentShaderCommon}
    
    void main () {
        ${cloudsFragmentShader}
    }

`;
