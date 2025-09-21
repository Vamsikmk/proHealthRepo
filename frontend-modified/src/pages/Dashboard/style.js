import styled from 'styled-components';

export const Container = styled.div`
  padding: 100px 20px 40px; /* espaço para navbar fixa */
  max-width: 900px;
  margin: 0 auto;
  background-color: #fff5ef;
`;

export const Heading = styled.h2`
  font-size: 2rem;
  color: #2c2c54;
  font-weight: 700;
  margin-bottom: 10px;
`;

export const SummaryText = styled.p`
  font-size: 1rem;
  color: #4b4b4b;
  margin-bottom: 30px;
`;

export const Section = styled.section`
  margin-bottom: 40px;

  h3 {
    font-size: 1.2rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 10px;
  }

  p {
    font-size: 1rem;
    color: #555;
    line-height: 1.5;
  }
`;

export const List = styled.ul`
  padding-left: 20px;
`;

export const ListItem = styled.li`
  margin-bottom: 8px;
  color: #555;
  font-size: 0.95rem;
  line-height: 1.4;
`;
