import * as THREE from "three";

export type Colors = {
  oceanDeep?: string;
  oceanBase?: string;
  oceanShallow?: string;
  snowColor?: string;
  vegetationCool?: string;
  vegetationWarm?: string;
  rockBase?: string;
  rockHighlight?: string;
  aridBase?: string;
  aridHighlight?: string;
};

export type PlanetViewOptions = {
  radius?: number;
  divisions?: number;
  seed?: number;
  waterElevation?: number;
  elevationScale?: number;
  snowTempThreshold?: number;
  colors?: Colors;
};
