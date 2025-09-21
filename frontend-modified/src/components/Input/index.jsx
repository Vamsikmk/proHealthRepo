import { InputContainer } from "./style";

export function Input({ placeholder, type, value, onChange, label }) {
  return (
    <InputContainer>
      <label>{label}</label>
      <input 
        type={type} 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange} 
      />
    </InputContainer>
  )
}