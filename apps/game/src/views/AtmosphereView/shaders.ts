export const planetVertexShaderCommon = /* glsl */ `
    uniform uint seed;
    uniform float baseRadius;

    varying vec3 vWorldPosition;
    varying vec3 vPosition;
`;

export const planetVertexShader = /* glsl */ `
        vec3 dir = normalize(position);
        vPosition = position;
        vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;

`;

export const planetFragmentShaderCommon = /* glsl */ `
    varying vec3 vWorldPosition;
    varying vec3 vPosition;

    uniform float time;
    uniform vec3 sunPosition;
    uniform vec3 meshWorldPosition;
    uniform float planetRadius;
    uniform float radius;

    uniform float visibilityLeft;
    uniform float visibilityRight;

    uniform vec3 dayColor;
    uniform vec3 sunsetColor;
`;

const volumetric = /* glsl */ `
    const int MAX_STEPS = 256;
    const float STEP_SIZE = 1.0;
    vec3 rayOrigin = cameraPosition;
    vec3 rayDir = normalize(vWorldPosition - cameraPosition);


    float t = 0.0;

    vec3 accumulatedColor = vec3(0.0);

    if(distanceToCenter > planetRadius) {
        for(int i = 0; i < MAX_STEPS; i++) {
            vec3 p = rayOrigin + rayDir * t;
            float distToCenter = length(p - meshWorldPosition);


            // Only calculate if inside atmosphere but outside planet
            if(distToCenter > planetRadius && distToCenter < radius) {
                vec3 pNormal = normalize(p - meshWorldPosition);
                float sunDot = dot(pNormal, sunDirection); 
                sunDot = clamp(sunDot, 0.0, 1.0); // only lit side
                float angleFactor = pow(1.0 - sunDot, 3.0); // low sun = more orange

                vec3 atmColorLit = mix(dayColor, sunsetColor, angleFactor);

                float h = (distToCenter - planetRadius) / (radius - planetRadius); // 0..1
                
                float density = exp(-h * 10.0); // Exponential falloff
        
                
                accumulatedColor += atmColorLit * density * STEP_SIZE;

                 // --- ✨ Clamp brightness to avoid blowout ---
                float maxBrightness = max(max(atmColorLit.r, atmColorLit.g), atmColorLit.b);
                float brightness = max(max(accumulatedColor.r, accumulatedColor.g), accumulatedColor.b);
                if (brightness > maxBrightness) {
                    accumulatedColor *= maxBrightness / brightness;
                }
            }

            // Stop if we leave atmosphere
            if(distToCenter > radius) break;

            t += STEP_SIZE;
        }
    }
`;

export const fresenelFunction = /* glsl */ `
    float fresnel(vec3 viewDir, vec3 normal, float power) {
        normal = normalize(normal) * (gl_FrontFacing ? 1.0 : -1.0);
        // viewDir: normalized direction from point toward camera
        // normal: surface or atmosphere normal (pointing outward)
        // power: controls sharpness of the rim (2–8 typical)
        float d= abs(dot(viewDir, normal));
        float f = 1.0 - clamp(d, 0.0, 1.0);
        // return pow(clamp(f, 0.0, 1.0), power);
        return pow(f, power);
    }
`;

export const planetFragmentShader = /* glsl */ ` 
    float atmosphereThickness = radius - planetRadius;
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    vec3 normalo = normalize(vWorldPosition - meshWorldPosition);
    float distanceToCenter = length(cameraPosition - meshWorldPosition);
    vec3 sunDirection = normalize(sunPosition - meshWorldPosition);
    float sunFactor = max(dot(normalo, sunDirection), 0.0);

    ${volumetric}

    float fres = fresnel(viewDir, normalo, 2.0);

    vec3 finalColor = 0.9 * accumulatedColor + fres * dayColor * 0.03;

    vec3 fragToSun = normalize(sunPosition - vWorldPosition);
    float sunDot = dot(normalize(vWorldPosition - meshWorldPosition), fragToSun); // cosine between surface normal and sun
    float visibility = smoothstep(visibilityLeft, visibilityRight, sunDot); // small band around zero


    gl_FragColor = vec4(finalColor, 0.8 * visibility);
`;

export const planetFragmentShaderComplete = /* glsl */ `
    ${planetFragmentShaderCommon}
    ${fresenelFunction}


    void main() {
        ${planetFragmentShader}
    }

`;
