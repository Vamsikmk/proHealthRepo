import styled from 'styled-components'

export const ButtonContainer = styled.button`
  background-color: ${({ theme }) => theme.COLORS.DARKPURPLE};
  color: ${({ theme }) => theme.COLORS.WHITE};
  border-radius: 10px;
  padding: 15px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  width: 100%;
  height: 100%;
  transition: background-color 0.3s ease;
  margin-top: 1rem;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: .5rem;

  &:hover {
    background-color: ${({ theme }) => theme.COLORS.DARKPURPLE};
  }
`

