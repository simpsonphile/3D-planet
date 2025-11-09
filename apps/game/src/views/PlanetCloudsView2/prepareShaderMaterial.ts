import * as THREE from "three";
import { cloudsVertexShader, cloudsFragmentShaderComplete } from "./shaders";

const prepareShaderMaterial = ({
  uniforms,
}: {
  uniforms: { [uniform: string]: THREE.IUniform<any> };
}) => {
  const material = new THREE.ShaderMaterial({
    vertexShader: cloudsVertexShader,
    fragmentShader: cloudsFragmentShaderComplete,
    uniforms: {
      ...uniforms,
      ...THREE.ShaderLib.standard.uniforms,
    },
    transparent: true,
    // depthWrite: true,
    // depthTest: true,
    side: THREE.DoubleSide,
  });

  return material;
};

export default prepareShaderMaterial;
