import { useEffect } from "react";
import {
  Navbar,
  Hero,
  Section,
  Footer,
  Logo,
  NavLink,
  NavRight,
  NavButton,
  ProfileCard,
  FeaturesGrid,
  FeatureItem,
  IconWrapper,
  Title,
  Description,
  Subtitle,
  Grid,
  Card,
  IconContainer,
  Team
} from "./style";
import { useAuth0 } from "@auth0/auth0-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaClipboardList, FaBrain, FaVial, FaSearch, FaFingerprint, FaClock, FaShieldAlt, FaNotesMedical } from "react-icons/fa";


export default function LandingPage() {
  useEffect(() => {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))?.scrollIntoView({
          behavior: "smooth",
        });
      });
    });
  }, []);

  const { loginWithRedirect } = useAuth0()

  return (
    <>
      <Navbar>
          <div>
            <Logo href="#hero">ProHealth</Logo>
            <NavLink href="#what-we-do">What We Do</NavLink>
            <NavLink href="#benefits">Benefits</NavLink>
            <NavLink href="#team">Our Team</NavLink>
          </div>

          <NavRight className="nav-buttons">
          <NavButton
            onClick={() =>
              loginWithRedirect({
                authorizationParams: {
                  screen_hint: 'signup',
                  prompt: 'login'
                }
              })
            }
          >
            Sign up
          </NavButton>

          <NavButton
            onClick={() =>
              loginWithRedirect({
                authorizationParams: {
                  prompt: 'login'
                }
              })
            }
          >
            Login
          </NavButton>
 
        </NavRight>
      </Navbar>

      <Hero id="hero">
        <h1>Your Personalized Probiotic Solution</h1>
        <p>Get AI-powered supplement recommendations based on your unique health profile</p>
        <NavButton
          onClick={() =>
            loginWithRedirect({
              authorizationParams: {
                screen_hint: 'signup',
                prompt: 'login'
              }
            })
          }
        >
          Let's get started!
        </NavButton>
      </Hero>

      <Section id="what-we-do">
      <h2>What ProHealth Does</h2>
      <Subtitle>
        We match your unique health profile with clinical-grade probiotics using advanced AI technology
      </Subtitle>

      <FeaturesGrid>
          <Card>
            <IconWrapper><FaClipboardList /></IconWrapper>
            <Title>Comprehensive Health Assessment</Title>
            <Description>
              Our detailed questionnaire captures your symptoms, medical conditions, lifestyle factors, and digestive health to create a complete profile.
            </Description>
          </Card>

          <Card>
            <IconWrapper><FaBrain /></IconWrapper>
            <Title>AI-Powered Analysis</Title>
            <Description>
              Our algorithm analyzes your data against our comprehensive database of clinical-grade probiotics to find your ideal matches.
            </Description>
          </Card>

          <Card>
            <IconWrapper><FaVial /></IconWrapper>
            <Title>Personalized Recommendations</Title>
            <Description>
              Receive a detailed report with your top probiotic matches, scientific rationale, proper dosing, and complementary lifestyle recommendations.
            </Description>
          </Card>
        </FeaturesGrid>
      </Section>

      <Section id="benefits" background="lavander">
        <h2>Benefits</h2>
        <Subtitle>Why choose ProHealth for your digestive health journey</Subtitle>

        <Grid>
          <Card>
            <IconContainer><FaSearch /></IconContainer>
            <Title>Evidence-Based</Title>
            <Description>
              All recommendations are backed by clinical research and rated according to scientific evidence strength for maximum effectiveness.
            </Description>
          </Card>

          <Card>
            <IconContainer><FaFingerprint /></IconContainer>
            <Title>Personalized Approach</Title>
            <Description>
              No more one-size-fits-all solutions. Get probiotic recommendations tailored to your unique health profile, symptoms, and conditions.
            </Description>
          </Card>

          <Card>
            <IconContainer><FaClock /></IconContainer>
            <Title>Time & Money Saving</Title>
            <Description>
              Stop wasting money on ineffective supplements. Our targeted recommendations help you find what works for your body faster.
            </Description>
          </Card>

          <Card>
            <IconContainer><FaShieldAlt /></IconContainer>
            <Title>Science-First Approach</Title>
            <Description>
              Our database includes only clinically-studied probiotics with established efficacy for specific health conditions.
            </Description>
          </Card>

          <Card>
            <IconContainer><FaNotesMedical /></IconContainer>
            <Title>Educational Content</Title>
            <Description>
              Learn why specific strains work for your conditions with detailed explanations of mechanisms and benefits.
            </Description>
          </Card>

          <Card>
            <IconContainer><FaBrain /></IconContainer>
            <Title>Advanced Technology</Title>
            <Description>
              Our AI engine continuously improves its recommendations based on the latest research and clinical studies.
            </Description>
          </Card>
        </Grid>
      </Section>

      <Section id="team">
        <h2>Our Team</h2>
        <p className="subtitle">Meet the passionate coders behind ProHealth</p>

        <Team>
          <ProfileCard>
            <img src="https://www.github.com/apaolaoliveira.png" alt="" />
            <h3>Paola Oliveira</h3>
            <p>Full Stack Developer</p>
            <div>
              <a href="https://www.github.com/apaolaoliveira" target="_blank">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/apaolaoliveira/" target="_blank">
                <FaLinkedin />
              </a>
            </div>
          </ProfileCard>

          <ProfileCard>
            <img src="https://github.com/MaxThi332.png" alt="" />
            <h3>Minh Thi</h3>
            <p>Designer</p>
            <div>
              <a href="https://github.com/MaxThi332" target="_blank">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/minh-n-thi/" target="_blank">
                <FaLinkedin />
              </a>
            </div>
          </ProfileCard>

          <ProfileCard>
            <img src="https://github.com/Vamsikmk.png" alt="" />
            <h3>Vamsi Kumar</h3>
            <p>Full Stack Developer</p>
            <div>
              <a href="https://github.com/Vamsikmk" target="_blank">
                <FaGithub />
              </a>
              <a href="https://linkedin.com/in/kummaraguntavamsi" target="_blank">
                <FaLinkedin />
              </a>
            </div>
          </ProfileCard>

          <ProfileCard>
            <img src="https://github.com/seerapubhavyareddy.png" alt="" />
            <h3>Bhavya Reddy</h3>
            <p>Backend Developer</p>
            <div>
              <a href="https://github.com/seerapubhavyareddy" target="_blank">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/bhavyareddyseerapu" target="_blank">
                <FaLinkedin />
              </a>
            </div>
          </ProfileCard>
        </Team>
      </Section>

      <Footer background="lavander">
        <p>Made with 💜 at USF Hackabull 2025</p>
      </Footer>
    </>
  );
}
