import React from 'react';
import {
  CardContainer,
  Brand,
  Strain,
  Rationale,
  Dosage,
  EvidenceTag
} from './style';

const ProbioticCard = ({ brandName, probioticStrain, rationale, dosageGuidance, evidenceLevel }) => {
  return (
    <CardContainer>
      <Brand>{brandName}</Brand>
      <Strain>{probioticStrain}</Strain>
      <Rationale>{rationale}</Rationale>
      <Dosage>Dosage: {dosageGuidance}</Dosage>
      <EvidenceTag level={evidenceLevel}>{evidenceLevel} Evidence</EvidenceTag>
    </CardContainer>
  );
};

export default ProbioticCard;
