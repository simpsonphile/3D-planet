import { useControlsStore } from "./ControlsStore";
import { useAtmosphereStore } from "./AtmosphereStore";
import { usePlanetStore } from "./PlanetStore";
import { useSunStore } from "./SunStore";
import { useCloudsStore } from "./CloudsStore";

// Define a singleton object
export const AppStores = {
  planetStore: usePlanetStore,
  sunStore: useSunStore,
  atmosphereStore: useAtmosphereStore,
  controlsStore: useControlsStore,
  cloudsStore: useCloudsStore,
};

export function initStoreRegistry() {
  AppStores.planetStore = usePlanetStore;
  AppStores.sunStore = useSunStore;
  AppStores.atmosphereStore = useAtmosphereStore;
  AppStores.controlsStore = useControlsStore;
  AppStores.cloudsStore = useCloudsStore;
}
