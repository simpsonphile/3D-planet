import { addComponent, addEntity } from "bitecs";
import { world } from "../World";
import { ViewArrayType, ViewRef, sunViews } from "../components/ViewRef";

import SunView from "@game/views/SunView";
import { createStoreSubscribers } from "@front/stores/helpers";

type createSunOptions = {
  radius: number;
};

export function createSun({ radius }: createSunOptions) {
  const eid = addEntity(world);

  const { color, position } = window.stores.sunStore.getState();
  const sunView = new SunView({
    radius,
    color,
  });

  sunView.setPosition(position);

  createStoreSubscribers(window.stores.sunStore, sunView.update.bind(sunView));

  window.scene.scene.add(sunView.mesh);

  const viewIndex = sunViews.push(sunView) - 1;

  addComponent(world, ViewRef, eid);
  ViewRef.id[eid] = viewIndex;
  ViewRef.arrayType[eid] = ViewArrayType.Sun;

  return eid;
}
