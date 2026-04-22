import React from 'react';
import styled from 'styled-components';
import { Stats } from '../types/game';

const Container = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const Title = styled.h3`
  font-size: 1.1rem;
  color: #feca57;
  margin-bottom: 1rem;
  text-align: center;
`;

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
`;

const StatItem = styled.div``;

const StatLabel = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.4rem;
`;

const StatName = styled.span`
  font-size: 0.85rem;
  color: #d0d0d0;
`;

const StatValue = styled.span<{ value: number }>`
  font-size: 0.85rem;
  font-weight: bold;
  color: ${props => {
    if (props.value >= 70) return '#4ade80';
    if (props.value >= 40) return '#feca57';
    return '#ef4444';
  }};
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
`;

const ProgressFill = styled.div<{ value: number; color: string }>`
  height: 100%;
  width: ${props => props.value}%;
  background: ${props => props.color};
  border-radius: 4px;
  transition: width 0.5s ease;
`;

const statConfig: { key: keyof Stats; label: string; color: string }[] = [
  { key: 'health', label: '健康', color: '#4ade80' },
  { key: 'happiness', label: '幸福感', color: '#f472b6' },
  { key: 'stress', label: '压力', color: '#ef4444' },
  { key: 'socialConnection', label: '社交连接', color: '#60a5fa' },
  { key: 'selfAwareness', label: '自我认知', color: '#a78bfa' },
  { key: 'independence', label: '独立性', color: '#fbbf24' },
  { key: 'career', label: '职业发展', color: '#34d399' },
  { key: 'finance', label: '财务状况', color: '#fbbf24' },
];

interface StatsBarProps {
  stats: Stats;
}

const StatsBar: React.FC<StatsBarProps> = ({ stats }) => {
  return (
    <Container>
      <Title>📊 状态面板</Title>
      <StatGrid>
        {statConfig.map(({ key, label, color }) => (
          <StatItem key={key}>
            <StatLabel>
              <StatName>{label}</StatName>
              <StatValue value={stats[key]}>{stats[key]}</StatValue>
            </StatLabel>
            <ProgressBar>
              <ProgressFill value={stats[key]} color={color} />
            </ProgressBar>
          </StatItem>
        ))}
      </StatGrid>
    </Container>
  );
};

export default StatsBar;
