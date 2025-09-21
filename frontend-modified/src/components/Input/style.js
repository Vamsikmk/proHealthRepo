import styled from  'styled-components'

export const InputContainer = styled.div`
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

  input {
    border: 1px solid #ccc;
    border-radius: 5px;
    padding: 15px;
    height: 36px;
  }
`