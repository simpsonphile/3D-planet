import { Input } from "../Input";
import * as styles from "./index.css";
import React from "react";

interface InputPositionProps {
  value: { x: number; y: number; z: number };
  onChange: (value: { x: number; y: number; z: number }) => void;
}

const InputPosition: React.FC<InputPositionProps> = ({ value, onChange }) => {
  const handleChange =
    (axis: "x" | "y" | "z") => (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = {
        ...value,
        [axis]: Number(e.target.value),
      };
      onChange(newValue);
    };

  return (
    <div className={styles.inputPosition}>
      <Input
        type="number"
        placeholder="x"
        value={value.x}
        onChange={handleChange("x")}
      />
      <Input
        type="number"
        placeholder="y"
        value={value.y}
        onChange={handleChange("y")}
      />
      <Input
        type="number"
        placeholder="z"
        value={value.z}
        onChange={handleChange("z")}
      />
    </div>
  );
};

export default InputPosition;
