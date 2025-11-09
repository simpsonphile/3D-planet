import * as THREE from "three";
import { injectShaderChunk } from "./utilities";
import {
  planetFragmentShader,
  planetFragmentShaderCommon,
  planetVertexShader,
  planetVertexShaderCommon,
} from "./shaders";

const prepareShaderMaterial = ({
  uniforms,
}: {
  uniforms: { [uniform: string]: THREE.IUniform<any> };
}) => {
  const { fragmentShader, vertexShader } = THREE.ShaderLib.standard;

  let customVertexShader = injectShaderChunk(
    vertexShader,
    "#include <common>",
    planetVertexShaderCommon,
    "after"
  );
  customVertexShader = injectShaderChunk(
    customVertexShader,
    "#include <begin_vertex>",
    planetVertexShader,
    "after"
  );
  let customFragmentShader = injectShaderChunk(
    fragmentShader,
    "#include <common>",
    planetFragmentShaderCommon,
    "before"
  );
  customFragmentShader = injectShaderChunk(
    customFragmentShader,
    "#include <color_fragment>",
    planetFragmentShader,
    "replace"
  );

  const material = new THREE.ShaderMaterial({
    // vertexShader,
    // fragmentShader,
    vertexShader: customVertexShader,
    fragmentShader: customFragmentShader,
    uniforms: {
      ...uniforms,
      ...THREE.ShaderLib.standard.uniforms,
    },
    lights: true,
  });

  return material;
};

export default prepareShaderMaterial;
