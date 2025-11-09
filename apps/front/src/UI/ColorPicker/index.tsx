import React, { useState, useRef, useEffect } from "react";
import { SketchPicker } from "react-color";
import { Input } from "../Input/index";
import * as styles from "./index.css";

interface ColorPickerProps {
  color: string;
  onChange: (hex: string) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  color,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <div
        style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span
          className={styles.colorPreview}
          style={{ backgroundColor: color }}
        />
        <Input readOnly value={color} />
      </div>

      {isOpen && (
        <div style={{ position: "absolute", zIndex: 100, marginTop: 4 }}>
          <SketchPicker
            color={color}
            onChangeComplete={(c) => onChange(c.hex)}
          />
        </div>
      )}
    </div>
  );
};
