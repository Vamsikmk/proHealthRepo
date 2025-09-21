import { ButtonContainer } from "./style";

export function Button({ title, onClick, disabled, icon }) {
  return (
    <ButtonContainer onClick={onClick} disabled={disabled}>
      {title}
      {icon && icon}
    </ButtonContainer>
  )
}


