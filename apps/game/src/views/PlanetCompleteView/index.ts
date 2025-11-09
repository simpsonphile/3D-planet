import AtmosphereView from "../AtmosphereView";
import PlanetCloudsView, {
  type PlanetCloudsViewOptions,
} from "../PlanetCloudsView2";
import PlanetView from "../PlanetView";
import * as THREE from "three";
import type { PlanetViewOptions } from "../PlanetView/types";
import type { AtmosphereViewOptions } from "../AtmosphereView/types";

type PlanetCompleteViewOptions = {
  radius: number;
  atmosphereRadius: number;
  cloudsRadius: number;
  atmosphere: Omit<AtmosphereViewOptions, "planetRadius">;
  clouds: PlanetCloudsViewOptions;
} & PlanetViewOptions;

export default class PlanetCompleteView {
  planet: PlanetView;
  atmosphere: AtmosphereView;
  clouds: PlanetCloudsView;
  mesh: THREE.Group;
  constructor({
    radius,
    atmosphereRadius,
    seed,
    elevationScale,
    waterElevation,
    atmosphere: { dayColor, sunsetColor },
    clouds,
  }: PlanetCompleteViewOptions) {
    this.planet = new PlanetView({
      radius,
      seed,
      elevationScale,
      waterElevation,
    });
    this.atmosphere = new AtmosphereView({
      radius: atmosphereRadius,
      planetRadius: radius,
      dayColor,
      sunsetColor,

      seed,
    });
    this.clouds = new PlanetCloudsView({
      ...clouds,
    });

    this.mesh = new THREE.Group();

    this.mesh.add(this.planet.mesh);
    this.mesh.add(this.atmosphere.mesh);

    window.deltaUpdater.add(this.planet.update.bind(this.planet));
    window.deltaUpdater.add(this.atmosphere.update.bind(this.atmosphere));
    window.deltaUpdater.add(this.clouds.update.bind(this.clouds));
  }

  setPosition(p: { x: number; y: number; z: number }) {
    this.mesh.position.set(p.x, p.y, p.z);
  }

  updatePlanetUniforms(changed: Record<string, any>) {
    this.planet.updateUniforms(changed);
  }

  updateAtmosphereUniforms(changed: Record<string, any>) {
    this.atmosphere.updateUniforms(changed);
  }

  updateCloudsUniforms(changed: Record<string, any>) {
    this.clouds.updateUniforms(changed);
  }
}
