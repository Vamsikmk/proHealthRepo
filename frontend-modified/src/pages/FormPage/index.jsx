import { useState } from "react";
import { Input } from "../../components/Input";
import { Select } from "../../components/Select";
import { Checkbox } from "../../components/Checkbox";
import questionsData from "./formQuestions";
import { PageContainer, FormContainer, ButtonContainer } from "./style";
import { FormSection } from "../../components/FormSection";
import { Button } from "../../components/Button";
import { IoIosSave } from "react-icons/io";
import { GrFormNextLink, GrFormPreviousLink } from "react-icons/gr";
import { SymptomSelector } from "../../components/SymptomSelect";
import { ProgressBar } from "../../components/ProgressBar";

export default function FormPage() {
  const [page, setPage] = useState(0);
  const [answers, setAnswers] = useState({});

  const questionsPerPage = 5;
  const startIndex = page * questionsPerPage;
  const endIndex = startIndex + questionsPerPage;
  const visibleQuestions = questionsData.slice(startIndex, endIndex);
  const totalPages = Math.ceil(questionsData.length / questionsPerPage);

  const handleChange = (name, value) => {
    setAnswers((prev) => ({ ...prev, [name]: value }));
  };

  const renderQuestion = (question) => {
    const commonProps = {
      label: question.label,
      value: answers[question.name] || "",
      onChange: (e) =>
        question.component === "Checkbox"
          ? handleChange(question.name, e)
          : handleChange(question.name, e.target?.value || e)
    };

    switch (question.component) {
      case "Input":
        return (
          <Input
            key={question.name}
            {...commonProps}
            placeholder={question.placeholder || ""}
            type={question.type}
          />
        );
      case "Select":
        return (
          <Select
            key={question.name}
            {...commonProps}
            options={question.options}
          />
        );
      case "Checkbox":
        return (
          <Checkbox
            key={question.name}
            label={question.label}
            options={question.options}
            value={answers[question.name] || []}
            onChange={(val) => handleChange(question.name, val)}
          />
        );
        case "SymptomSelector":
          return (
            <SymptomSelector
              key={question.name}
              label={question.label}
              value={answers[question.name] || []}
              onChange={(val) => handleChange(question.name, val)}
            />
          );
      default:
        return null;
    }
  };

  return (
    <PageContainer>
      <FormContainer>
        <FormSection
          currentPage={page}
          totalPages={totalPages}
          title="Personal Information"
          description="Please fill in your personal information"
        >
          {visibleQuestions.map((question) => renderQuestion(question))}

          <ButtonContainer>
            {page > 0 && (
              <Button
                onClick={() => setPage((prev) => prev - 1)}
                icon={<GrFormPreviousLink size={24} />}
                title="Back"
              />
            )}
            {page < totalPages - 1 ? (
              <Button
                onClick={() => setPage((prev) => prev + 1)}
                title="Next"
                icon={<GrFormNextLink size={24} />}
              />
            ) : (
              <Button
                onClick={() => console.log(answers)}
                title="Submit"
                icon={<IoIosSave size={24} />}
              />
            )}
          </ButtonContainer>
        </FormSection>
      </FormContainer>
    </PageContainer>
  );
}
