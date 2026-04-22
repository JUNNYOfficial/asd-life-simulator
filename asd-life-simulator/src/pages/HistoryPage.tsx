import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { HistoryEntry, getLifeStage } from '../types/game';

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  color: #fff;
  padding: 2rem;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
`;

const Title = styled.h1`
  font-size: 2rem;
  background: linear-gradient(90deg, #e94560, #ff6b6b, #feca57);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const BackButton = styled.button`
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  background: transparent;
  color: #d0d0d0;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #e94560;
    color: #e94560;
  }
`;

const Timeline = styled.div`
  max-width: 900px;
  margin: 0 auto;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 30px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(to bottom, #e94560, #feca57);
  }
`;

const TimelineItem = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
  position: relative;
`;

const TimelineDot = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #e94560;
  border: 3px solid #1a1a2e;
  flex-shrink: 0;
  margin-top: 0.5rem;
  z-index: 1;
`;

const TimelineContent = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  flex: 1;
`;

const TimelineAge = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  color: #feca57;
  margin-bottom: 0.5rem;
`;

const TimelineStage = styled.div`
  font-size: 0.85rem;
  color: #e94560;
  margin-bottom: 0.5rem;
`;

const EventTitle = styled.h3`
  font-size: 1.1rem;
  color: #fff;
  margin-bottom: 0.5rem;
`;

const ChoiceMade = styled.div`
  background: rgba(233, 69, 96, 0.1);
  border-radius: 8px;
  padding: 0.8rem;
  margin-top: 0.8rem;
  border-left: 3px solid #e94560;
`;

const ChoiceLabel = styled.div`
  font-size: 0.8rem;
  color: #e94560;
  margin-bottom: 0.3rem;
`;

const ChoiceText = styled.div`
  font-size: 0.95rem;
  color: #d0d0d0;
`;

const EffectsRow = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
  flex-wrap: wrap;
`;

const EffectTag = styled.span<{ positive: boolean }>`
  font-size: 0.75rem;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  background: ${props => props.positive ? 'rgba(74, 222, 128, 0.15)' : 'rgba(239, 68, 68, 0.15)'};
  color: ${props => props.positive ? '#4ade80' : '#ef4444'};
`;

const statNames: Record<string, string> = {
  health: '健康',
  happiness: '幸福感',
  stress: '压力',
  socialConnection: '社交',
  selfAwareness: '自我认知',
  independence: '独立性',
  career: '职业',
  finance: '财务',
};

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #a0a0a0;
`;

const EmptyIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`;

const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  
  // 从 localStorage 获取游戏历史
  const historyData = localStorage.getItem('asdGameHistory');
  const history: HistoryEntry[] = historyData ? JSON.parse(historyData) : [];

  // 如果没有历史记录，显示空状态
  if (history.length === 0) {
    return (
      <Container>
        <Header>
          <Title>人生回顾</Title>
          <BackButton onClick={() => navigate('/game')}>
            ← 返回游戏
          </BackButton>
        </Header>
        <EmptyState>
          <EmptyIcon>📖</EmptyIcon>
          <h2>暂无历史记录</h2>
          <p>完成一些人生选择后，你的故事将在这里呈现。</p>
        </EmptyState>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>人生回顾</Title>
        <BackButton onClick={() => navigate('/game')}>
          ← 返回游戏
        </BackButton>
      </Header>

      <Timeline>
        {history.map((entry, index) => {
          const stage = getLifeStage(entry.age);
          return (
            <TimelineItem key={index}>
              <TimelineDot />
              <TimelineContent>
                <TimelineAge>{entry.age} 岁</TimelineAge>
                <TimelineStage>{stage.name}</TimelineStage>
                <EventTitle>{entry.event.title}</EventTitle>
                
                <ChoiceMade>
                  <ChoiceLabel>你的选择：</ChoiceLabel>
                  <ChoiceText>{entry.choice.text}</ChoiceText>
                  
                  {entry.choice.effects && Object.keys(entry.choice.effects).length > 0 && (
                    <EffectsRow>
                      {Object.entries(entry.choice.effects).map(([key, value]) => (
                        <EffectTag key={key} positive={(value || 0) > 0}>
                          {statNames[key] || key}: {(value || 0) > 0 ? '+' : ''}{value}
                        </EffectTag>
                      ))}
                    </EffectsRow>
                  )}
                </ChoiceMade>
              </TimelineContent>
            </TimelineItem>
          );
        })}
      </Timeline>
    </Container>
  );
};

export default HistoryPage;
