import styled from "styled-components";

export const StyledNavbar = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  width: 100%; 
  background-color: ${({theme}) => theme.COLORS.LAVANDER}; 
  color: ${({theme}) => theme.COLORS.DARKPURPLE};
  padding: 20px; 

  position: fixed;
  left: 0;
  top: 0;

  div {
    display: flex;
    gap: 1rem;
  }
`;

export const NavItem = styled.button`
  background: none;
  border: none;
  padding: 10px;
  cursor: pointer;
  font-size: 18px;
  color: ${({ theme }) => theme.COLORS.DARKPURPLE};
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;
  overflow: hidden;
  transition: color 0.3s ease;

  &:focus {
    outline: none;
  }

  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    height: 1px;
    width: 0%;
    background-color: #aaa;
    transition: width 0.3s ease;
  }

  &:hover:after {
    width: 100%;
  }
`;


export const Aside = styled.aside`
  display: flex;
  gap: .5rem;
`;

export const Logo = styled.img`
  width: 40%; 
  margin-bottom: 20px; 
`;