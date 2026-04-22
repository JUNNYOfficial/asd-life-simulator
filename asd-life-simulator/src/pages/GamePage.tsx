import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useGameState } from '../hooks/useGameState';
import StatsBar from '../components/StatsBar';
import ASDTraitsPanel from '../components/ASDTraitsPanel';
import EventCard from '../components/EventCard';
import LifeStageIndicator from '../components/LifeStageIndicator';
import { getLifeStage } from '../types/game';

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
  flex-wrap: wrap;
  gap: 1rem;
`;

const CharacterInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Avatar = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #e94560, #ff6b6b);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
`;

const CharacterName = styled.h2`
  font-size: 1.3rem;
  color: #fff;
  margin: 0;
`;

const CharacterDetails = styled.p`
  font-size: 0.85rem;
  color: #a0a0a0;
  margin: 0;
`;

const AgeDisplay = styled.div`
  text-align: center;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 0.8rem 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const AgeNumber = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #feca57;
`;

const AgeLabel = styled.div`
  font-size: 0.8rem;
  color: #a0a0a0;
`;

const MainContent = styled.div`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const EventArea = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
`;

const StageInfo = styled.div`
  text-align: center;
  margin-bottom: 1rem;
`;

const StageName = styled.h3`
  font-size: 1.2rem;
  color: #e94560;
  margin-bottom: 0.3rem;
`;

const StageDescription = styled.p`
  font-size: 0.9rem;
  color: #a0a0a0;
`;

const GameOverOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const GameOverCard = styled.div`
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  border-radius: 20px;
  padding: 3rem;
  max-width: 500px;
  width: 90%;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const GameOverTitle = styled.h2`
  font-size: 2rem;
  color: #e94560;
  margin-bottom: 1rem;
`;

const GameOverText = styled.p`
  font-size: 1.1rem;
  color: #d0d0d0;
  margin-bottom: 2rem;
  line-height: 1.7;
`;

const FinalStats = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
`;

const FinalStatRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);

  &:last-child {
    border-bottom: none;
  }
`;

const FinalStatLabel = styled.span`
  color: #a0a0a0;
`;

const FinalStatValue = styled.span<{ value: number }>`
  font-weight: bold;
  color: ${props => {
    if (props.value >= 70) return '#4ade80';
    if (props.value >= 40) return '#feca57';
    return '#ef4444';
  }};
`;

const RestartButton = styled.button`
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: bold;
  border: none;
  border-radius: 12px;
  background: linear-gradient(90deg, #e94560, #ff6b6b);
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(233, 69, 96, 0.4);
  }
`;

const HistoryButton = styled.button`
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  background: transparent;
  color: #d0d0d0;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-right: 1rem;

  &:hover {
    border-color: #e94560;
    color: #e94560;
  }
`;

const NoEventMessage = styled.div`
  text-align: center;
  padding: 3rem;
  color: #a0a0a0;
`;

const GamePage: React.FC = () => {
  const navigate = useNavigate();
  const { gameState, currentEvent, startGame, makeChoice, restartGame } = useGameState();

  useEffect(() => {
    // 检查是否有角色信息
    const characterData = localStorage.getItem('asdGameCharacter');
    if (!characterData) {
      navigate('/create-character');
      return;
    }

    // 如果游戏状态为空，开始新游戏
    if (!gameState) {
      const { name, gender } = JSON.parse(characterData);
      startGame(name, gender);
    }
  }, [gameState, startGame, navigate]);

  const handleRestart = () => {
    restartGame();
    localStorage.removeItem('asdGameCharacter');
    navigate('/');
  };

  if (!gameState) {
    return (
      <Container>
        <NoEventMessage>加载中...</NoEventMessage>
      </Container>
    );
  }

  const stageInfo = getLifeStage(gameState.currentAge);

  return (
    <Container>
      <Header>
        <CharacterInfo>
          <Avatar>
            {gameState.character.gender === 'male' ? '♂' : 
             gameState.character.gender === 'female' ? '♀' : '⚧'}
          </Avatar>
          <div>
            <CharacterName>{gameState.character.name}</CharacterName>
            <CharacterDetails>
              ASD 人生模拟器
            </CharacterDetails>
          </div>
        </CharacterInfo>

        <AgeDisplay>
          <AgeNumber>{gameState.currentAge}</AgeNumber>
          <AgeLabel>岁</AgeLabel>
        </AgeDisplay>
      </Header>

      <LifeStageIndicator currentStage={gameState.currentStage} />

      <StageInfo>
        <StageName>{stageInfo.name}</StageName>
        <StageDescription>{stageInfo.description}</StageDescription>
      </StageInfo>

      <MainContent>
        <Sidebar>
          <StatsBar stats={gameState.stats} />
          <ASDTraitsPanel traits={gameState.character.asdTraits} />
        </Sidebar>

        <EventArea>
          {currentEvent ? (
            <EventCard 
              event={currentEvent} 
              onChoice={makeChoice} 
            />
          ) : !gameState.isGameOver ? (
            <NoEventMessage>
              <p>当前年龄段没有更多事件</p>
              <p>游戏继续中...</p>
            </NoEventMessage>
          ) : null}
        </EventArea>
      </MainContent>

      {gameState.isGameOver && (
        <GameOverOverlay>
          <GameOverCard>
            <GameOverTitle>人生旅程结束</GameOverTitle>
            <GameOverText>
              {gameState.character.name} 在 {gameState.currentAge} 岁时，
              因 {gameState.gameOverReason} 结束了人生旅程。
            </GameOverText>

            <FinalStats>
              <FinalStatRow>
                <FinalStatLabel>最终年龄</FinalStatLabel>
                <FinalStatValue value={gameState.currentAge}>
                  {gameState.currentAge} 岁
                </FinalStatValue>
              </FinalStatRow>
              <FinalStatRow>
                <FinalStatLabel>健康</FinalStatLabel>
                <FinalStatValue value={gameState.stats.health}>
                  {gameState.stats.health}
                </FinalStatValue>
              </FinalStatRow>
              <FinalStatRow>
                <FinalStatLabel>幸福感</FinalStatLabel>
                <FinalStatValue value={gameState.stats.happiness}>
                  {gameState.stats.happiness}
                </FinalStatValue>
              </FinalStatRow>
              <FinalStatRow>
                <FinalStatLabel>自我认知</FinalStatLabel>
                <FinalStatValue value={gameState.stats.selfAwareness}>
                  {gameState.stats.selfAwareness}
                </FinalStatValue>
              </FinalStatRow>
              <FinalStatRow>
                <FinalStatLabel>社交连接</FinalStatLabel>
                <FinalStatValue value={gameState.stats.socialConnection}>
                  {gameState.stats.socialConnection}
                </FinalStatValue>
              </FinalStatRow>
              <FinalStatRow>
                <FinalStatLabel>职业发展</FinalStatLabel>
                <FinalStatValue value={gameState.stats.career}>
                  {gameState.stats.career}
                </FinalStatValue>
              </FinalStatRow>
            </FinalStats>

            <div>
              <HistoryButton onClick={() => navigate('/history')}>
                查看人生回顾
              </HistoryButton>
              <RestartButton onClick={handleRestart}>
                重新开始
              </RestartButton>
            </div>
          </GameOverCard>
        </GameOverOverlay>
      )}
    </Container>
  );
};

export default GamePage;
