import type { IShipView } from "@game/views/ships/IShipView";
import type ModelWrapper from "@game/views/ModelWrapper";
import { defineComponent, Types } from "bitecs";
import PlanetCompleteView from "@game/views/PlanetCompleteView";
import type SunView from "@game/views/SunView";

export enum ViewArrayType {
  Ship = 0,
  Missile = 1,
  Planet = 2,
  Sun = 3,

  // add other types if needed
}

export const ViewRef = defineComponent({
  id: Types.ui32,
  arrayType: Types.ui8, // 0 = bodies, 1 = missileBodies
});

export const missileViews: ModelWrapper[] = [];
export const shipViews: (IShipView & ModelWrapper)[] = [];
export const planetViews: PlanetCompleteView[] = [];
export const sunViews: SunView[] = [];

export const viewStores = {
  [ViewArrayType.Ship]: shipViews,
  [ViewArrayType.Missile]: missileViews,
  [ViewArrayType.Planet]: planetViews,
  [ViewArrayType.Sun]: sunViews,
};
