import { usePlanetStore } from "@front/stores/PlanetStore";
import CardExpandable from "../CardExpandable";
import FormField from "../FormField";
import { Input } from "../Input";

import { ColorPicker } from "../ColorPicker";
import { Stack } from "../Stack";
import SunSettings from "./SunSettings";
import AtmosphereSettings from "./AtmosphereSettings";
import CloudsSettings from "./CloudsSettings";

function PlanetSettingsColors() {
  const { colors, setColors } = usePlanetStore();

  const colorKeys = Object.keys(colors) as (keyof typeof colors)[];

  const colorInputs = colorKeys.map((color: keyof typeof colors) => (
    <FormField
      label={color}
      key={color}
      style={{ flex: "0 1 calc(50% - 4px)" }}
    >
      <ColorPicker
        color={colors[color]}
        onChange={(hex) => setColors({ [color]: hex })}
      />
    </FormField>
  ));

  return (
    <CardExpandable title="Planet Color Settings" variant="surface">
      <Stack wrap="wrap" direction="row" gap="s3">
        {colorInputs}
      </Stack>
    </CardExpandable>
  );
}

function PlanetSettings() {
  const {
    seed,
    setSeed,
    elevationScale,
    setElevationScale,
    waterElevation,
    setWaterElevation,
  } = usePlanetStore();

  return (
    <CardExpandable title="Planet Settings" defaultOpen variant="surface">
      <Stack direction="column" gap="s3">
        <FormField label="seed">
          <Input
            type="number"
            min="0"
            value={seed}
            onChange={(e) => setSeed(Number(e.target.value))}
          />
        </FormField>
        <FormField label="elevation scale">
          <Input
            type="number"
            step="1"
            min="0"
            value={elevationScale}
            onChange={(e) => setElevationScale(Number(e.target.value))}
          />
        </FormField>
        <FormField label="water elevation">
          <Input
            type="number"
            step="0.01"
            min="0"
            max="1"
            value={waterElevation}
            onChange={(e) => setWaterElevation(Number(e.target.value))}
          />
        </FormField>
      </Stack>
    </CardExpandable>
  );
}

function VideoSettings() {
  return (
    <CardExpandable title="Video Settings" variant="surface">
      yeah
    </CardExpandable>
  );
}

export default function Sidebar() {
  return (
    <Stack direction="column" gap="s3">
      <PlanetSettings />
      <PlanetSettingsColors />
      <AtmosphereSettings />
      <CloudsSettings />
      <SunSettings />

      <VideoSettings />
    </Stack>
  );
}
