export const vertexShader = /* glsl */ `
varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vViewDir;

    void main() {
        vUv = uv;
        vNormal = normal;
        
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mvPosition.xyz);
        
        // pass normal for lighting
        gl_Position = projectionMatrix * mvPosition;
    }
`;

export const fragmentShader = /* glsl */ `
    uniform float emissiveIntensity;
    uniform float time;
    uniform vec3 coreColor;
    uniform vec3 edgeColor;

    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vViewDir;

    void main() {
        // Fresnel glow
        float fresnel = pow(1.0 - dot(vNormal, vViewDir), 3.0);

        // Core fades toward edges of cylinder
        float coreMask = smoothstep(0.4, 0.0, abs(vUv.x - 0.5));

        // Tip fade
        float tipMask = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.8, vUv.y);

        // Flicker
        float flicker = 0.8 + 0.2 * sin(time * 40.0 + vUv.y * 10.0);

        vec3 color = mix(edgeColor, coreColor, coreMask);
        color += fresnel * 0.5;

        gl_FragColor = vec4(color * emissiveIntensity * flicker * tipMask, 1.0);
    }
`;
