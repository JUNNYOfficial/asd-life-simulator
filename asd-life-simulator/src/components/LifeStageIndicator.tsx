import React from 'react';
import styled from 'styled-components';
import { LifeStage, LIFE_STAGES } from '../types/game';

const Container = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const StageDot = styled.div<{ active: boolean; completed: boolean }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => {
    if (props.active) return '#e94560';
    if (props.completed) return '#4ade80';
    return 'rgba(255, 255, 255, 0.2)';
  }};
  transition: all 0.3s ease;
  position: relative;

  &::after {
    content: '${props => props.active ? '●' : ''}';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 6px;
    color: #fff;
  }
`;

const StageLabel = styled.span<{ active: boolean }>`
  font-size: 0.75rem;
  color: ${props => props.active ? '#e94560' : '#888'};
  font-weight: ${props => props.active ? 'bold' : 'normal'};
`;

const StageItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
`;

const Connector = styled.div<{ completed: boolean }>`
  width: 20px;
  height: 2px;
  background: ${props => props.completed ? '#4ade80' : 'rgba(255, 255, 255, 0.1)'};
  align-self: center;
  margin-top: -20px;
`;

interface LifeStageIndicatorProps {
  currentStage: LifeStage;
}

const LifeStageIndicator: React.FC<LifeStageIndicatorProps> = ({ currentStage }) => {
  const currentIndex = LIFE_STAGES.findIndex(s => s.stage === currentStage);

  return (
    <Container>
      {LIFE_STAGES.map((stage, index) => (
        <React.Fragment key={stage.stage}>
          <StageItem>
            <StageDot 
              active={stage.stage === currentStage}
              completed={index < currentIndex}
            />
            <StageLabel active={stage.stage === currentStage}>
              {stage.name}
            </StageLabel>
          </StageItem>
          {index < LIFE_STAGES.length - 1 && (
            <Connector completed={index < currentIndex} />
          )}
        </React.Fragment>
      ))}
    </Container>
  );
};

export default LifeStageIndicator;
