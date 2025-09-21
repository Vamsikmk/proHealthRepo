import styled from 'styled-components';

export const CardContainer = styled.div`
  background-color: #ffffff;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  width: 100%;
  margin: 20px auto;

  &:hover {
    transform: scale(1.05);
    transition: transform 0.2s ease;
    cursor: pointer;
  }
`;

export const Brand = styled.h2`
  font-size: 1.4rem;
  color: #2C2C54;
  margin-bottom: 0.4rem;
`;

export const Strain = styled.p`
  font-size: 1rem;
  color: #4b4b4b;
  font-weight: bold;
`;

export const Rationale = styled.p`
  margin-top: 10px;
  font-size: 0.95rem;
  color: #555;
`;

export const Dosage = styled.p`
  margin-top: 10px;
  font-size: 0.9rem;
  font-style: italic;
  color: #777;
`;

export const EvidenceTag = styled.span`
  display: inline-block;
  margin-top: 12px;
  padding: 6px 12px;
  font-size: 0.8rem;
  font-weight: bold;
  border-radius: 20px;
  background-color: ${({ level }) =>
    level === 'Strong' ? '#d4edda' :
    level === 'Moderate' ? '#fff3cd' :
    '#f8d7da'};
  color: ${({ level }) =>
    level === 'Strong' ? '#155724' :
    level === 'Moderate' ? '#856404' :
    '#721c24'};
`;
