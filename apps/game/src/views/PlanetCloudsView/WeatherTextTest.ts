import * as THREE from "three";
import { createWeatherTexture } from "./textures/WeatherTexture";

export default class WeatherTexTest {
  constructor() {
    this.weatherTex = createWeatherTexture(128);

    // Fullscreen quad geometry
    const geo = new THREE.PlaneGeometry(2, 2);

    // Shader just samples the texture
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        weatherTex: { value: this.weatherTex },
        scale: { value: 0.2 },
        innerWidth: { value: window.innerWidth },
        innerHeight: { value: window.innerHeight },
      },
      vertexShader: `
                void main() {
                    gl_Position = vec4(position, 1.0);
                }
            `,
      fragmentShader: `
                uniform sampler2D weatherTex;
                uniform float scale;
                uniform float innerWidth;
                uniform float innerHeight;

                void main() {
                    vec2 uv = gl_FragCoord.xy / vec2( innerWidth, innerHeight );
                    
                    // simple scaling so you can zoom texture
                    uv *= scale;

                    float c = texture(weatherTex, uv).r;

                    gl_FragColor = vec4(vec3(c), 1.0);
                }
            `,
    });

    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false; // always render

    window.scene.scene.add(this.mesh);

    // optional: wheel zoom for debugging
    window.addEventListener("wheel", (e) => {
      mat.uniforms.scale.value *= e.deltaY > 0 ? 1.1 : 0.9;
    });
  }
}
