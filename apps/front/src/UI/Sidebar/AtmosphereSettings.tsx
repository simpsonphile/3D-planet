import CardExpandable from "../CardExpandable";
import { ColorPicker } from "../ColorPicker";
import FormField from "../FormField";
import { Input } from "../Input";
import { useAtmosphereStore } from "@front/stores/AtmosphereStore";
import { Stack } from "../Stack";

export default function AtmosphereSettings() {
  const { dayColor, sunsetColor, radius, set } = useAtmosphereStore();
  return (
    <CardExpandable title="Atmosphere Settings" variant="surface">
      <Stack direction="column" gap="s3">
        <Stack direction="row" gap="s3">
          <FormField label="Day color">
            <ColorPicker
              color={dayColor}
              onChange={(dayColor) => set({ dayColor })}
            />
          </FormField>
          <FormField label="Sunset color">
            <ColorPicker
              color={sunsetColor}
              onChange={(sunsetColor) => set({ sunsetColor })}
            />
          </FormField>
        </Stack>

        <FormField label="radius">
          <Input
            type="number"
            value={radius}
            onChange={(radius) => set({ radius: Number(radius) })}
          />
        </FormField>
      </Stack>
    </CardExpandable>
  );
}
