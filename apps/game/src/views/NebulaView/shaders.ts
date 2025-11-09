const vertexShader = /* glsl */ `
    attribute float size;
    attribute float opacity;
    varying vec3 vColor;
    varying float vOpacity;
    void main() {
        vColor = color;
        vOpacity = opacity;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size; // scale by distance
        gl_Position = projectionMatrix * mvPosition;
    }
`;

const fragmentShader = /* glsl */ `
uniform sampler2D pointTexture;
uniform float time;
varying float vOpacity;
varying vec3 vColor;

void main() {
    vec4 tex = texture2D(pointTexture, gl_PointCoord);
    float flicker = 0.05 * (sin(time) * 0.5 + 0.5);
    float alpha = tex.a * vOpacity * 0.95 + flicker;
    vec3 color = vColor * tex.rgb;
    gl_FragColor =vec4(color, alpha);
}
`;

// const fragmentShader = /* glsl */ `
//     uniform sampler2D pointTexture;
//     uniform float time;

//     varying vec3 vColor;
//     varying float vOpacity;

//     float hash(vec2 p) {
//         return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
//     }

//     float noise(vec2 p) {
//         return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
//     }

//     void main() {
//         vec2 uv = gl_PointCoord;
//         float n = noise(uv * 5.0 + vec2(time * 0.5, time * 0.7));

//         float alpha = vOpacity * texture2D(pointTexture, uv).a;
//         alpha *= 0.6 + 0.4 * n;

//         vec3 col = vColor * (0.8 + 0.2 * n);

//         gl_FragColor = vec4(col, alpha);

//         if (gl_FragColor.a < 0.01) discard;
//     }
// `;
export { vertexShader, fragmentShader };

// gl_PointSize = size * (300.0 / -mvPosition.z); // scale by distance
