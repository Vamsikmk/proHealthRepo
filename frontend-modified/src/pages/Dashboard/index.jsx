import { useEffect, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../service/api';
import Navbar from '../../components/Navbar';

import {
  Container,
  Heading,
  SummaryText,
  Section,
  List,
  ListItem
} from './style';

export default function Dashboard() {
  const { user, logout } = useAuth0();
  const navigate = useNavigate();

  const [report, setReport] = useState(null);

  useEffect(() => {
    async function fetchReport() {
      try {
        const response = await api.get('/report'); // troque a rota conforme sua API
        setReport(response.data);
      } catch (error) {
        console.error('Erro ao buscar dados:', error);
      }
    }

    fetchReport();
  }, []);

  return (
    <Container>
      <Navbar logout={logout} />
      <Heading>Welcome, {user.name}</Heading>
      <SummaryText>
        Make a better choice today and build a healthier life.
      </SummaryText>

      {report && (
        <>
          <Section>
            <h3>Summary</h3>
            <p>{report.summary}</p>
          </Section>

          <Section>
            <h3>Identified Health Concerns</h3>
            <List>
              {report.identified_health_concerns.map((item, index) => (
                <ListItem key={index}>{item}</ListItem>
              ))}
            </List>
          </Section>

          <Section>
            <h3>Lifestyle Recommendations</h3>
            <List>
              {report.lifestyle_recommendations.map((item, index) => (
                <ListItem key={index}>{item}</ListItem>
              ))}
            </List>
          </Section>

          <Section>
            <h3>Dietary Recommendations</h3>
            <List>
              {report.dietary_recommendations.map((item, index) => (
                <ListItem key={index}>{item}</ListItem>
              ))}
            </List>
          </Section>
        </>
      )}
    </Container>
  );
}
