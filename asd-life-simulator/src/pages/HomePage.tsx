import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  color: #fff;
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  text-align: center;
  background: linear-gradient(90deg, #e94560, #ff6b6b, #feca57);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.h2`
  font-size: 1.5rem;
  color: #a0a0a0;
  margin-bottom: 2rem;
  text-align: center;
`;

const Description = styled.p`
  font-size: 1.1rem;
  max-width: 600px;
  text-align: center;
  line-height: 1.8;
  margin-bottom: 3rem;
  color: #d0d0d0;
`;

const StartButton = styled.button`
  padding: 1rem 3rem;
  font-size: 1.3rem;
  font-weight: bold;
  border: none;
  border-radius: 50px;
  background: linear-gradient(90deg, #e94560, #ff6b6b);
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(233, 69, 96, 0.4);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(233, 69, 96, 0.6);
  }

  &:active {
    transform: translateY(0);
  }
`;

const InfoSection = styled.div`
  margin-top: 4rem;
  max-width: 700px;
  text-align: center;
`;

const InfoTitle = styled.h3`
  font-size: 1.3rem;
  color: #feca57;
  margin-bottom: 1rem;
`;

const InfoText = styled.p`
  font-size: 0.95rem;
  color: #b0b0b0;
  line-height: 1.7;
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
  max-width: 800px;
  width: 100%;
`;

const FeatureCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-3px);
  }
`;

const FeatureIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
`;

const FeatureTitle = styled.h4`
  font-size: 1rem;
  color: #fff;
  margin-bottom: 0.5rem;
`;

const FeatureDesc = styled.p`
  font-size: 0.85rem;
  color: #a0a0a0;
`;

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <Title>ASD 人生模拟器</Title>
      <Subtitle>Autism Spectrum Disorder Life Simulator</Subtitle>
      
      <Description>
        这是一个体验 ASD（自闭症谱系障碍）人群一生的模拟游戏。
        通过游戏，你将了解 ASD 个体在不同人生阶段面临的独特挑战、
        感官体验、社交困境，以及他们的独特优势和成长历程。
      </Description>

      <StartButton onClick={() => navigate('/create-character')}>
        开始游戏
      </StartButton>

      <FeatureGrid>
        <FeatureCard>
          <FeatureIcon>🧠</FeatureIcon>
          <FeatureTitle>ASD 特征模拟</FeatureTitle>
          <FeatureDesc>体验感官敏感、社交沟通差异、特殊兴趣等 ASD 核心特征</FeatureDesc>
        </FeatureCard>
        <FeatureCard>
          <FeatureIcon>📅</FeatureIcon>
          <FeatureTitle>完整人生阶段</FeatureTitle>
          <FeatureDesc>从婴儿期到老年期，体验 ASD 个体在不同年龄的挑战与成长</FeatureDesc>
        </FeatureCard>
        <FeatureCard>
          <FeatureIcon>💡</FeatureIcon>
          <FeatureTitle>ASD 视角</FeatureTitle>
          <FeatureDesc>每个事件都包含 ASD 相关的背景说明和考虑因素</FeatureDesc>
        </FeatureCard>
        <FeatureCard>
          <FeatureIcon>🎮</FeatureIcon>
          <FeatureTitle>互动选择</FeatureTitle>
          <FeatureDesc>通过不同的选择，了解各种应对策略的利弊</FeatureDesc>
        </FeatureCard>
      </FeatureGrid>

      <InfoSection>
        <InfoTitle>关于这款游戏</InfoTitle>
        <InfoText>
          这款游戏旨在增进对 ASD 人群的理解和同理心。游戏中的场景基于 ASD 个体的真实经历，
          但每个人的体验都是独特的。我们希望这款游戏能帮助消除误解，促进包容。
          <br /><br />
          <strong>注意：</strong>这款游戏不能替代专业的 ASD 诊断或治疗。
          如果您怀疑自己或家人可能有 ASD，请咨询专业人士。
        </InfoText>
      </InfoSection>
    </Container>
  );
};

export default HomePage;
