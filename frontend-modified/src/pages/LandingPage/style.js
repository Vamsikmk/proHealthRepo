import styled from "styled-components";

export const Navbar = styled.nav`
  background: ${props => props.theme.COLORS.WHITE};
  padding: 10px 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 10;

  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;

  div {
    display: flex;
    align-items: center;
    gap: 10px;
  }
`;

export const Logo = styled.span`
  font-size: 24px;
  font-weight: bold;
  color: ${props => props.theme.COLORS.DARKPURPLE};
`;

export const NavLink = styled.a`
  margin: 0 10px;
  text-decoration: none;
  color: ${props => props.theme.COLORS.DARKPURPLE};
  font-weight: 500;
`;

export const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: 30px;
`;

export const NavButton = styled.button`
  background-color: ${props => props.theme.COLORS.DARKPURPLE};
  color: ${props => props.theme.COLORS.WHITE};
  padding: 10px 20px;
  border-radius: 5px;
  text-decoration: none;
  cursor: pointer;
  border: none;
  font-size: 16px;
  font-weight: 600;

  &:hover {
    transform: scale(1.05);
    transition: transform 0.3s ease;
    cursor: pointer;
  }
`;


export const Hero = styled.section`
  background: linear-gradient(to right, ${props => props.theme.COLORS.DARKLAVANDER}, ${props => props.theme.COLORS.LAVANDER});
  padding: 80px 0;
  height: 50vh;
  text-align: center;
  

  .container {
    max-width: 800px;
    margin: 0 auto;
    padding: 0 20px;
  }

  h1 {
    font-size: 36px;
    margin-bottom: 16px;
  }

  p {
    font-size: 18px;
    color: ${props => props.theme.COLORS.WHITE};
    margin-bottom: 32px;
  }
`;

export const Section = styled.section`
  background-color: ${(props) => (props.background === "lavander" ? props.theme.COLORS.LAVANDER : "white")};
  padding: 60px 20px;
  text-align: center;
  height: 100vh;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  h2 {
    font-size: 28px;
    margin-bottom: 12px;
    color: #2c2f84;
  }

  .subtitle {
    color: #666;
    font-size: 16px;
    margin-bottom: 30px;
  }

  .benefits {
    background-color: red !important;
  }
`;

export const Team = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  justify-content: center;
`;

export const ProfileCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 30px;
  width: max-content;
  background-color: ${props => props.theme.COLORS.LAVANDER};
  border-radius: 16px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  width: 300px;

  img {
    width: 100px;
    height: 100px;
    border-radius: 50%;
  }

  &:hover {
    transform: scale(1.05);
    transition: transform 0.3s ease;
    cursor: pointer;
  }

  svg {
    font-size: 30px;
    color: ${props => props.theme.COLORS.DARKPURPLE};
  }
`;

export const Subtitle = styled.p`
  font-size: 1rem;
  color: #666;
  margin-bottom: 40px;
`;

export const FeaturesGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  max-width: 800px;
  margin: 0 auto;

  @media(min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
  }
`;

export const FeatureItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 250px;
  margin: 0 auto;
`;

export const IconWrapper = styled.div`
  font-size: 2.5rem;
  color: #7b61ff;
  margin-bottom: 15px;
`;

export const Title = styled.h3`
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 10px;
`;

export const Description = styled.p`
  font-size: 0.95rem;
  color: #555;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  max-width: 1100px;
  margin: 0 auto;

  @media(min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;


export const Card = styled.div`
  background: white;
  padding: 25px;
  border-radius: 16px;
  text-align: left;
  box-shadow: 0 5px 20px rgba(0,0,0,0.05);

  &:hover {
    transform: scale(1.05);
    transition: transform 0.3s ease;
    cursor: pointer;
  }
`;

export const IconContainer = styled.div`
  background-color: #f0e9ff;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #7b61ff;
  font-size: 20px;
  margin-bottom: 15px;
`;

  export const Footer = styled.footer`
    background-color: #f2f2f2;
    padding: 40px;
    text-align: center;
    font-size: 14px;
    color: #777;
`;