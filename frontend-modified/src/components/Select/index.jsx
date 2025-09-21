import ReactSelect from "react-select";
import { SelectContainer } from "./style";

export function Select({ label, options, value, onChange }) {
  const selectedOption = options.find((opt) => opt.value === value) || null;

  return (
    <SelectContainer>
      <label>{label}</label>
      <ReactSelect
        value={selectedOption}
        onChange={(selected) => onChange(selected.value)}
        options={options}
        placeholder="Select an option"
        isSearchable
      />
    </SelectContainer>
  );
}
