import { addComponent, addEntity } from "bitecs";
import { world } from "../World";
import { ViewArrayType, ViewRef, planetViews } from "../components/ViewRef";

import PlanetCompleteView from "@game/views/PlanetCompleteView";
import { createStoreSubscribers } from "@front/stores/helpers";

import * as THREE from "three";

type createPlanetOptions = {
  startingPosition: {
    x: number;
    y: number;
    z: number;
  };
  radius: number;
  atmosphereRadius: number;
  cloudsRadius: number;
  elevationScale: number;
  seed: number;
};

export function createPlanet({
  radius,
  atmosphereRadius,
  cloudsRadius,
  startingPosition,
}: createPlanetOptions) {
  // 1. create entity
  const eid = addEntity(world);

  const { elevationScale, seed, waterElevation } =
    window.stores.planetStore.getState();
  const { dayColor, sunsetColor } = window.stores.atmosphereStore.getState();
  const { densityEdge1, densityEdge2 } = window.stores.cloudsStore.getState();

  // 2. create the visual instance
  const planetView = new PlanetCompleteView({
    radius,
    seed,
    atmosphereRadius,
    cloudsRadius,
    elevationScale,
    waterElevation,
    atmosphere: { dayColor, sunsetColor },
    clouds: {
      seed,
      planetCenter: new THREE.Vector3(
        startingPosition.x,
        startingPosition.y,
        startingPosition.z
      ),
      planetRadius: radius,
      cloudStart: 200,
      cloudHeight: 200,
      densityEdge1,
      densityEdge2,
    },
  });

  planetView.setPosition(startingPosition);

  createStoreSubscribers(
    window.stores.planetStore,
    planetView.updatePlanetUniforms.bind(planetView)
  );

  createStoreSubscribers(
    window.stores.atmosphereStore,
    planetView.updateAtmosphereUniforms.bind(planetView)
  );

  createStoreSubscribers(
    window.stores.cloudsStore,
    planetView.updateCloudsUniforms.bind(planetView)
  );

  // window.scene.scene.add(planetView.mesh);
  window.scene.scene.add(planetView.clouds.mesh);

  // 3. store it in the views array
  const viewIndex = planetViews.push(planetView) - 1;

  // 4. attach ViewRef component
  addComponent(world, ViewRef, eid);
  ViewRef.id[eid] = viewIndex;
  ViewRef.arrayType[eid] = ViewArrayType.Planet;

  // window.deltaUpdater.add(() => planetView.mesh.rotateX(0.02));
  // window.deltaUpdater.add(() => planetView.clouds.mesh.rotateY(-0.002));

  return eid;
}
