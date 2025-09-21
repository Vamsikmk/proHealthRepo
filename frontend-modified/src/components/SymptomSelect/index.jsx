import CreatableSelect from "react-select/creatable";
import { SymptomSelectorContainer } from "./style";
export function SymptomSelector({ label, value, onChange }) {
  const defaultOptions = [
    { label: "Bloating", value: "bloating" },
    { label: "Fatigue", value: "fatigue" },
    { label: "Cramps", value: "cramps" },
    { label: "Gas", value: "gas" },
    { label: "Constipation", value: "constipation" },
    { label: "Diarrhea", value: "diarrhea" },
  ];

  const handleChange = (selectedOptions) => {
    onChange(selectedOptions.map((opt) => opt.value));
  };

  const selectedValues = value.map((val) => ({
    label: val.charAt(0).toUpperCase() + val.slice(1),
    value: val,
  }));

  return (
    <SymptomSelectorContainer>
      <label>{label}</label>
      <CreatableSelect
        isMulti
        options={defaultOptions}
        value={selectedValues}
        onChange={handleChange}
        placeholder="Type symptoms and press Enter..."
      />
    </SymptomSelectorContainer>
  );
}
