import styled from "styled-components";

export const SelectContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;

  label {
    font-size: 16px;
    font-weight: 600;
    color: #333;
  }

  select {
    border: 1px solid #ccc;
    width: 100%;
    height: 50px;
    border-radius: 10px;
    padding: 15px;
    color: ${({ theme }) => theme.COLORS.BLACK};
  }
`;

