import * as THREE from "three";
import { injectShaderChunk } from "../PlanetView/utilities";
import {
  cloudsVertexShaderCommon,
  cloudsVertexShader,
  cloudsFragmentShaderComplete,
} from "./shaders";

const prepareShaderMaterial = ({
  uniforms,
}: {
  uniforms: { [uniform: string]: THREE.IUniform<any> };
}) => {
  const { vertexShader } = THREE.ShaderLib.standard;

  let customVertexShader = injectShaderChunk(
    vertexShader,
    "#include <common>",
    cloudsVertexShaderCommon,
    "after"
  );
  customVertexShader = injectShaderChunk(
    customVertexShader,
    "#include <begin_vertex>",
    cloudsVertexShader,
    "after"
  );

  const material = new THREE.ShaderMaterial({
    vertexShader: customVertexShader,
    fragmentShader: cloudsFragmentShaderComplete,
    uniforms: {
      ...uniforms,
      ...THREE.ShaderLib.standard.uniforms,
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  return material;
};

export default prepareShaderMaterial;
