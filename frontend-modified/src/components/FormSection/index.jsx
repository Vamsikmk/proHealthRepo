import { FormSectionContainer, TitleContainer } from "./style";
import { IoIosArrowRoundBack } from "react-icons/io";
import { ProgressBar } from "../ProgressBar";

export function FormSection({ allowBackButton, title, description, children, currentPage, totalPages }) {
  return (
    <FormSectionContainer>
      <ProgressBar currentPage={currentPage} totalPages={totalPages} />
      <TitleContainer>
        {allowBackButton && (
          <IoIosArrowRoundBack size={32} />
        )}
        <h3>{title}</h3>
      </TitleContainer>
      <p>{description}</p>
      {children}
    </FormSectionContainer>
  )
}
