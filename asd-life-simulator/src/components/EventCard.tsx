import React from 'react';
import styled from 'styled-components';
import { GameEvent, EventChoice } from '../types/game';

const Container = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  max-width: 700px;
  width: 100%;
`;

const CategoryBadge = styled.span<{ category: string }>`
  display: inline-block;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 1rem;
  background: ${props => {
    switch (props.category) {
      case 'social': return 'rgba(96, 165, 250, 0.2)';
      case 'sensory': return 'rgba(239, 68, 68, 0.2)';
      case 'education': return 'rgba(52, 211, 153, 0.2)';
      case 'career': return 'rgba(251, 191, 36, 0.2)';
      case 'health': return 'rgba(74, 222, 128, 0.2)';
      case 'family': return 'rgba(244, 114, 182, 0.2)';
      default: return 'rgba(167, 139, 250, 0.2)';
    }
  }};
  color: ${props => {
    switch (props.category) {
      case 'social': return '#60a5fa';
      case 'sensory': return '#ef4444';
      case 'education': return '#34d399';
      case 'career': return '#fbbf24';
      case 'health': return '#4ade80';
      case 'family': return '#f472b6';
      default: return '#a78bfa';
    }
  }};
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
  color: #fff;
  margin-bottom: 1rem;
`;

const Description = styled.p`
  font-size: 1rem;
  color: #d0d0d0;
  line-height: 1.7;
  margin-bottom: 1.5rem;
`;

const ASDContext = styled.div`
  background: rgba(233, 69, 96, 0.1);
  border: 1px solid rgba(233, 69, 96, 0.2);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.5rem;
`;

const ASDContextTitle = styled.h4`
  font-size: 0.9rem;
  color: #e94560;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ASDContextText = styled.p`
  font-size: 0.9rem;
  color: #e0a0a0;
  line-height: 1.6;
`;

const SensoryInfo = styled.div`
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.5rem;
`;

const SensoryTitle = styled.h4`
  font-size: 0.9rem;
  color: #ef4444;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SensoryText = styled.p`
  font-size: 0.85rem;
  color: #e0a0a0;
  line-height: 1.6;
`;

const ChoicesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ChoiceButton = styled.button`
  width: 100%;
  padding: 1.2rem;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.03);
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;

  &:hover {
    border-color: #e94560;
    background: rgba(233, 69, 96, 0.1);
    transform: translateX(5px);
  }
`;

const ChoiceText = styled.div`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #fff;
`;

const ChoiceDescription = styled.div`
  font-size: 0.9rem;
  color: #b0b0b0;
  margin-bottom: 0.5rem;
  line-height: 1.5;
`;

const ChoiceConsideration = styled.div`
  font-size: 0.8rem;
  color: #feca57;
  font-style: italic;
  line-height: 1.4;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
`;

const EffectPreview = styled.div`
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

interface EventCardProps {
  event: GameEvent;
  onChoice: (choice: EventChoice) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onChoice }) => {
  const categoryNames: Record<string, string> = {
    social: '社交',
    sensory: '感官',
    education: '教育',
    career: '职业',
    health: '健康',
    family: '家庭',
    daily: '日常',
  };

  return (
    <Container>
      <CategoryBadge category={event.category}>
        {categoryNames[event.category] || event.category}
      </CategoryBadge>
      
      <Title>{event.title}</Title>
      <Description>{event.description}</Description>

      {event.asdContext && (
        <ASDContext>
          <ASDContextTitle>🧠 ASD 视角</ASDContextTitle>
          <ASDContextText>{event.asdContext}</ASDContextText>
        </ASDContext>
      )}

      {event.sensoryInfo && (
        <SensoryInfo>
          <SensoryTitle>👂 感官信息</SensoryTitle>
          <SensoryText>{event.sensoryInfo}</SensoryText>
        </SensoryInfo>
      )}

      <ChoicesContainer>
        {event.choices.map((choice) => (
          <ChoiceButton key={choice.id} onClick={() => onChoice(choice)}>
            <ChoiceText>{choice.text}</ChoiceText>
            <ChoiceDescription>{choice.description}</ChoiceDescription>
            
            {choice.effects && Object.keys(choice.effects).length > 0 && (
              <EffectPreview>
                {Object.entries(choice.effects).map(([key, value]) => (
                  <EffectTag key={key} positive={(value || 0) > 0}>
                    {statNames[key] || key}: {(value || 0) > 0 ? '+' : ''}{value}
                  </EffectTag>
                ))}
              </EffectPreview>
            )}
            
            {choice.asdConsiderations && (
              <ChoiceConsideration>
                💡 {choice.asdConsiderations}
              </ChoiceConsideration>
            )}
          </ChoiceButton>
        ))}
      </ChoicesContainer>
    </Container>
  );
};

export default EventCard;
