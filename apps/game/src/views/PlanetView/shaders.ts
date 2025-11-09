import { noiseGLSL } from "../../core/shaders/noiseShaders";

export const planetVertexShaderCommon = /* glsl */ `
    uniform uint seed;
    uniform float baseRadius;
    uniform float elevationScale;
    uniform float waterElevation;

    varying float vElevation;
    varying float vTemperature;
    varying float vHumidity;
    varying float vSlope;
    varying vec3 vPosition;
    varying vec3 vWorldPosition;

    ${noiseGLSL} 
`;

export const planetVertexShader = /* glsl */ `
        vec3 dir = normalize(position);
        vPosition = position;

        float continents = fbm(position * 0.0005, seed);
        float mountains  = ridged(position * 0.05, seed);
        float detail     = fbm(position * 0.025, seed);

        // float detail = 0.0;

        // float elevation = continents + 0.5 * mountains + 0.1 * detail;
        float elevation = continents;

        if (continents > waterElevation) {
            float coastMask = smoothstep(waterElevation, waterElevation + 0.05, elevation);
            elevation += coastMask * (0.5 * (mountains > 0.2 ? mountains : 0.0) + 0.1 * detail);
        }


        float normElevation = elevation;

        float e1 = fbm((position + vec3(10.0, 0.0, 0.0)) * 0.0025, seed);
        float e2 = fbm((position + vec3(0.0, 10.0, 0.0)) * 0.0025, seed);

        float slope = abs(e1 - normElevation) + abs(e2 - normElevation);
        slope *= 0.5;
        vSlope = slope;


        // float normElevation = elevation / 1.564;
        float finalElevation = normElevation < waterElevation ? waterElevation : normElevation;
        float displacement = baseRadius + finalElevation * elevationScale;

        transformed = dir * displacement;

        vWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;

        vElevation = normElevation;

        // temperature
        float latitude = abs(dir.y);
        float baseTemp = 1.0 - latitude;
        float tempNoise = fbm(position * 0.001, seed);
        float baseWeight = 0.85;
        float noiseWeight = 0.15;
        tempNoise = (tempNoise - 0.5) * 0.2;

        float temp = baseWeight * baseTemp + noiseWeight * tempNoise;

        if (vElevation > waterElevation) {
            temp -= (vElevation - waterElevation) * 0.2;
        }

        vTemperature = temp;

        // humidity
        float humidityNoise = fbm(position * 0.001 + 1.0, seed);

        vHumidity = humidityNoise;
`;

export const planetVertexShaderDepth = /* glsl */ `
    ${planetVertexShader}
    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);

`;

export const planetFragmentShaderCommon = /* glsl */ `
    uniform uint seed;
    uniform float time;
    uniform float waterElevation;
    uniform float snowTempThreshold;

    varying float vElevation;
    varying float vTemperature;
    varying float vHumidity;
    varying float vSlope;
    varying vec3 vWorldPosition;
    varying vec3 vPosition;


    uniform vec3 sunPosition;
    uniform vec3 meshWorldPosition;

    //colors
    uniform vec3 oceanDeep;
    uniform vec3 oceanBase;
    uniform vec3 oceanShallow;

    uniform vec3 snowColor;
    uniform vec3 vegetationCool;
    uniform vec3 vegetationWarm;
    uniform vec3 rockBase;
    uniform vec3 rockHighlight;
    uniform vec3 aridBase;
    uniform vec3 aridHighlight;

    ${noiseGLSL}
`;

export const planetFragmentShader = /* glsl */ ` 
    vec3 sunDirection = normalize(sunPosition - meshWorldPosition);

    float shoreBlend = 0.02;

    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    vec3 normalo = normalize(cross(dFdx(vWorldPosition), dFdy(vWorldPosition))); 

    if (vElevation <= waterElevation + shoreBlend) { //oceans
        // calculate waveNormal

        // === Animated Wave Normal ===
        float waveAmplitude = 0.1;   // strength of ripple
        float waveScale = 0.01;       // frequency of ripples

        vec3 waveNormal = normalo + waveAmplitude * vec3(
            // fbm(vPosition.xy * waveScale + vec2(time, 0.0,0.0)),
            fbm(vec3(vPosition.xy * waveScale, time)),
            fbm(vec3(vPosition.yz * waveScale, time)),
            fbm(vec3(vPosition.xz * waveScale, time))
        );

        waveNormal = normalize(waveNormal);

        // Replace normal for lighting calculations
        // normal = waveNormal;


        float depth = (waterElevation - vElevation) / waterElevation;
        depth = pow(depth, 0.25);
        depth = clamp(depth, 0.0, 1.0);

       vec3 ocean = mix(oceanBase, oceanDeep, depth);


       float tempFactor = clamp(vTemperature * 0.5, 0.0, 1.0);

       ocean = mix(ocean,oceanShallow, tempFactor);


       // coastline turquoise tint
        // float shallowFactor = 1.0 - smoothstep(0.0, 0.2, depth);
        // vec3 subsurfaceColor = vec3(0.0, 0.6, 0.5); // turquoise tint
        // diffuseColor.rgb = mix(diffuseColor.rgb, subsurfaceColor, shallowFactor * 0.3);


        // shores
        float shoreFactor = clamp((vElevation - waterElevation) / shoreBlend, 0.0, 1.0);
        diffuseColor.rgb = mix(ocean, aridBase, shoreFactor);


        // fresnel effect
        float fresnel = pow(1.0 - dot(viewDir, waveNormal), 3.0);
        fresnel = clamp(fresnel, 0.0, 1.0);
        diffuseColor.rgb += fresnel * 0.2;


        // sun highlight
        vec3 lightDir = normalize(sunDirection); // or use dot with env lighting later
        float spec = pow(max(dot(reflect(-lightDir, waveNormal), viewDir), 0.0), 32.0);
        diffuseColor.rgb  += spec * 0.3;

    } 
    else { // snow
        if (vTemperature < snowTempThreshold) {
           diffuseColor.rgb = vec3(snowColor);
        }
        else if (vTemperature < 0.7) { // vegetation
            float vegetationMask = smoothstep(waterElevation, 1.4, vElevation);
            float slopeThreshold = 0.6;
            bool isVegetation = (vSlope < slopeThreshold) && (vegetationMask < 1.0);

            vec3 finalColor;

            if (isVegetation) {
                float t = smoothstep(0.2, 0.7, vTemperature);
                finalColor = mix(vegetationCool, vegetationWarm, t); 

                finalColor = mix(aridBase, finalColor, vHumidity);
            } else {
                float rockSlopeFactor = clamp((vSlope - slopeThreshold) / (1.0 - slopeThreshold), 0.0, 1.0);
                finalColor = mix(rockBase, rockHighlight, rockSlopeFactor);
            }

            diffuseColor.rgb = finalColor;
        } else { // sahara
            float d = smoothstep(0.7, 1.0, vTemperature);


            diffuseColor.rgb = mix(aridBase, aridHighlight, d);


            diffuseColor.rgb = mix(diffuseColor.rgb, vegetationWarm, vHumidity * 0.5);
        }
    }
`;
