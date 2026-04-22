import React from 'react';
import styled from 'styled-components';
import { ASDTraits } from '../types/game';

const Container = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const Title = styled.h3`
  font-size: 1.1rem;
  color: #e94560;
  margin-bottom: 1rem;
  text-align: center;
`;

const TraitGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const TraitItem = styled.div``;

const TraitHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.4rem;
`;

const TraitName = styled.span`
  font-size: 0.85rem;
  color: #d0d0d0;
`;

const TraitValue = styled.span<{ value: number }>`
  font-size: 0.85rem;
  font-weight: bold;
  color: ${props => {
    if (props.value >= 70) return '#ef4444';
    if (props.value >= 50) return '#feca57';
    return '#4ade80';
  }};
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
`;

const ProgressFill = styled.div<{ value: number }>`
  height: 100%;
  width: ${props => props.value}%;
  background: ${props => {
    if (props.value >= 70) return '#ef4444';
    if (props.value >= 50) return '#feca57';
    return '#4ade80';
  }};
  border-radius: 4px;
  transition: width 0.5s ease;
`;

const TraitDescription = styled.p`
  font-size: 0.75rem;
  color: #888;
  margin-top: 0.3rem;
  font-style: italic;
`;

const traitConfig: { key: keyof ASDTraits; label: string; description: string }[] = [
  { 
    key: 'sensorySensitivity', 
    label: '感官敏感度', 
    description: '对光线、声音、气味、触觉等感官刺激的敏感程度' 
  },
  { 
    key: 'socialCommunication', 
    label: '社交沟通能力', 
    description: '理解社交线索、非语言沟通和维持关系的能力' 
  },
  { 
    key: 'repetitiveBehavior', 
    label: '重复行为倾向', 
    description: '对重复动作、routine 和可预测性的需求程度' 
  },
  { 
    key: 'specialInterestIntensity', 
    label: '特殊兴趣强度', 
    description: '对特定主题深度专注和投入的程度' 
  },
  { 
    key: 'emotionalRegulation', 
    label: '情绪调节能力', 
    description: '管理和调节情绪反应的能力' 
  },
  { 
    key: 'cognitiveFlexibility', 
    label: '认知灵活性', 
    description: '适应变化、转换思维和应对意外情况的能力' 
  },
];

interface ASDTraitsPanelProps {
  traits: ASDTraits;
}

const ASDTraitsPanel: React.FC<ASDTraitsPanelProps> = ({ traits }) => {
  return (
    <Container>
      <Title>🧠 ASD 特征</Title>
      <TraitGrid>
        {traitConfig.map(({ key, label, description }) => (
          <TraitItem key={key}>
            <TraitHeader>
              <TraitName>{label}</TraitName>
              <TraitValue value={traits[key]}>{traits[key]}</TraitValue>
            </TraitHeader>
            <ProgressBar>
              <ProgressFill value={traits[key]} />
            </ProgressBar>
            <TraitDescription>{description}</TraitDescription>
          </TraitItem>
        ))}
      </TraitGrid>
    </Container>
  );
};

export default ASDTraitsPanel;
