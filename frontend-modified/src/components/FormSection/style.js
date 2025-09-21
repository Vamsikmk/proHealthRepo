import styled from 'styled-components'

export const FormSectionContainer = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;

  background-color: ${({ theme }) => theme.COLORS.WHITE};
  border-radius: 1rem;
  padding: 3rem;
  width: 500px;

  h3 {
    font-size: 24px;
    font-weight: 600;
    color: ${({ theme }) => theme.COLORS.DARKPURPLE};
  }
    
  p {
    font-size: 16px;
    font-weight: 400;
    color: ${({ theme }) => theme.COLORS.DARKPURPLE};
    margin-bottom: 1rem;
    align-self: flex-start;
  }
`

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  align-self: flex-start;

  svg {
    cursor: pointer;
  }
`
