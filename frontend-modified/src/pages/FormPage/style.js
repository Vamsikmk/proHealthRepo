import styled from 'styled-components'

export const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`

export const FormContainer = styled.div`
  height: 100%;
  margin: 50px 0;
  h2 {
    font-size: 20px;
    font-weight: 600;
    color: ${({ theme }) => theme.COLORS.DARKPURPLE};
  }
`

export const ButtonContainer = styled.div`
  display: flex;
  gap: 10px;
  width: 100%;
`
