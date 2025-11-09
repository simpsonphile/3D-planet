import { useSunStore } from "@front/stores/SunStore";
import CardExpandable from "../CardExpandable";
import { ColorPicker } from "../ColorPicker";
import FormField from "../FormField";
import InputPosition from "../InputPosition";
import { Stack } from "../Stack";

export default function SunSettings() {
  const { color, position, set } = useSunStore();
  return (
    <CardExpandable title="Sun Settings" variant="surface">
      <Stack direction="column" gap="s3">
        <FormField label="color">
          <ColorPicker color={color} onChange={(color) => set({ color })} />
        </FormField>

        <FormField label="position">
          <InputPosition
            value={position}
            onChange={(position) => set({ position })}
          />
        </FormField>
      </Stack>
    </CardExpandable>
  );
}
