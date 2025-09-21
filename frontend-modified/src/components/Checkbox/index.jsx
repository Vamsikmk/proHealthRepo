import { useState } from "react";
import { CheckboxContainer } from "./style";
import { Input } from "../Input";

export function Checkbox({ label, options, value, onChange }) {
  const safeValue = Array.isArray(value) ? value : [];
  const [otherText, setOtherText] = useState("");

  const toggleOption = (optionValue) => {
    const isRemoving = safeValue.includes(optionValue);
    let updated = isRemoving
      ? safeValue.filter((v) => v !== optionValue)
      : [...safeValue, optionValue];

    if (optionValue === "Other" && isRemoving) {
      setOtherText("");
      updated = updated.filter((v) => !v.startsWith("Other:"));
    }

    onChange(updated);
  };

  const handleOtherChange = (e) => {
    const text = e.target.value;
    setOtherText(text);

    const filtered = safeValue.filter((v) => v !== "Other" && !v.startsWith("Other:"));
    const updated = text ? [...filtered, "Other", `Other: ${text}`] : filtered;

    onChange(updated);
  };

  const isOtherSelected = safeValue.includes("other");

  return (
    <CheckboxContainer>
      <label>{label}</label>
      {options.map((opt, index) => (
        <div key={index}>
          <input
            type="checkbox"
            checked={safeValue.includes(opt.value)}
            onChange={() => toggleOption(opt.value)}
          />
          <span>{opt.label}</span>
        </div>
      ))}

      {isOtherSelected && (
        <Input
          type="text"
          placeholder="Please specify"
          value={otherText}
          onChange={handleOtherChange}
        />
      )}
    </CheckboxContainer>
  );
}
