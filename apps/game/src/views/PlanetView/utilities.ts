import type { Colors } from "./types";
import * as THREE from "three";
type InjectionMode = "before" | "after" | "replace";

export function injectShaderChunk(
  shaderCode: string,
  token: string,
  snippet: string,
  mode: InjectionMode = "after"
): string {
  const index = shaderCode.indexOf(token);
  if (index === -1) return shaderCode;

  switch (mode) {
    case "before":
      return shaderCode.slice(0, index) + snippet + shaderCode.slice(index);
    case "after":
      return (
        shaderCode.slice(0, index + token.length) +
        snippet +
        shaderCode.slice(index + token.length)
      );
    case "replace":
      return (
        shaderCode.slice(0, index) +
        snippet +
        shaderCode.slice(index + token.length)
      );
    default:
      return shaderCode;
  }
}

export const applyUniforms = (
  shader: { uniforms: Record<string, unknown> },
  sourceUniforms: Record<string, unknown>
) => {
  for (const key in sourceUniforms) {
    if (key in sourceUniforms) {
      shader.uniforms[key] = sourceUniforms[key];
    }
  }
};

export const colorsToUniforms = (colors: Colors) => {
  return Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [
      key,
      { value: new THREE.Color(value) },
    ])
  );
};
