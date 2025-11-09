import CardExpandable from "../CardExpandable";
import FormField from "../FormField";
import { Stack } from "../Stack";
import { useCloudsStore } from "@front/stores/CloudsStore";
import { Input } from "../Input";

export default function CloudsSettings() {
  const { densityEdge1, densityEdge2, set } = useCloudsStore();
  return (
    <CardExpandable title="Clouds Settings" variant="surface">
      <Stack direction="row" gap="s3">
        <FormField label="density edge 1">
          <Input
            min="0"
            step="0.01"
            max="1"
            type="number"
            value={densityEdge1}
            onChange={(e) => set({ densityEdge1: Number(e.target.value) })}
          />
        </FormField>
        <FormField label="density edge 2">
          <Input
            min="0"
            step="0.01"
            max="1"
            type="number"
            value={densityEdge2}
            onChange={(e) => set({ densityEdge2: Number(e.target.value) })}
          />
        </FormField>
      </Stack>
    </CardExpandable>
  );
}
