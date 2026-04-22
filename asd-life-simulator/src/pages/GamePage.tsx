import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useGameState } from '../hooks/useGameState';
import StatsBar from '../components/StatsBar';
import ASDTraitsPanel from '../components/ASDTraitsPanel';
import EventCard from '../components/EventCard';
import LifeStageIndicator from '../components/LifeStageIndicator';
import { getLifeStage, Achievement } from '../types/game';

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

const TopActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const IconButton = styled.button`
  padding: 0.5rem 0.8rem;
  font-size: 0.9rem;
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

const InfoPanel = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const InfoPanelTitle = styled.h4`
  font-size: 1rem;
  color: #feca57;
  margin-bottom: 0.8rem;
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const Tag = styled.span<{ type?: 'interest' | 'strength' | 'challenge' }>`
  font-size: 0.8rem;
  padding: 0.3rem 0.7rem;
  border-radius: 20px;
  background: ${props => {
    switch (props.type) {
      case 'interest': return 'rgba(96, 165, 250, 0.2)';
      case 'strength': return 'rgba(74, 222, 128, 0.2)';
      case 'challenge': return 'rgba(239, 68, 68, 0.2)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }};
  color: ${props => {
    switch (props.type) {
      case 'interest': return '#60a5fa';
      case 'strength': return '#4ade80';
      case 'challenge': return '#ef4444';
      default: return '#d0d0d0';
    }
  }};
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

const AchievementPopup = styled.div`
  position: fixed;
  top: 2rem;
  right: 2rem;
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  border: 1px solid rgba(254, 202, 87, 0.5);
  border-radius: 16px;
  padding: 1.2rem 1.5rem;
  z-index: 2000;
  max-width: 300px;
  animation: slideIn 0.5s ease;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);

  @keyframes slideIn {
    from {
      transform: translateX(120%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;

const AchievementPopupTitle = styled.div`
  font-size: 0.8rem;
  color: #feca57;
  margin-bottom: 0.3rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const AchievementPopupName = styled.div`
  font-size: 1.1rem;
  font-weight: bold;
  color: #fff;
  margin-bottom: 0.3rem;
`;

const AchievementPopupDesc = styled.div`
  font-size: 0.85rem;
  color: #a0a0a0;
`;

const AchievementsSection = styled.div`
  margin-top: 1.5rem;
  text-align: left;
`;

const AchievementsTitle = styled.h4`
  font-size: 1rem;
  color: #feca57;
  margin-bottom: 0.8rem;
`;

const AchievementList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const AchievementItem = styled.div`
  background: rgba(254, 202, 87, 0.1);
  border: 1px solid rgba(254, 202, 87, 0.2);
  border-radius: 8px;
  padding: 0.6rem 0.8rem;
`;

const AchievementName = styled.div`
  font-size: 0.9rem;
  font-weight: bold;
  color: #feca57;
`;

const AchievementDesc = styled.div`
  font-size: 0.8rem;
  color: #a0a0a0;
`;

const GamePage: React.FC = () => {
  const navigate = useNavigate();
  const { gameState, currentEvent, unlockedAchievements, startGame, makeChoice, restartGame } = useGameState();
  const [showAchievement, setShowAchievement] = useState<Achievement | null>(null);

  // 显示成就弹窗
  useEffect(() => {
    if (unlockedAchievements.length > 0) {
      const latest = unlockedAchievements[unlockedAchievements.length - 1];
      setShowAchievement(latest);
      const timer = setTimeout(() => setShowAchievement(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [unlockedAchievements]);

  useEffect(() => {
    // 检查是否有角色信息
    const characterData = localStorage.getItem('asdGameCharacter');
    if (!characterData && !gameState) {
      navigate('/create-character');
      return;
    }

    // 如果游戏状态为空，开始新游戏
    if (!gameState && characterData) {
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

        <TopActions>
          <IconButton onClick={() => navigate('/history')} title="查看人生回顾">
            📖 回顾
          </IconButton>
          <IconButton onClick={handleRestart} title="重新开始">
            🔄 重开
          </IconButton>
        </TopActions>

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
          
          <InfoPanel>
            <InfoPanelTitle>🌟 特殊兴趣</InfoPanelTitle>
            <TagList>
              {gameState.character.specialInterests.map((interest, i) => (
                <Tag key={i} type="interest">{interest}</Tag>
              ))}
            </TagList>
          </InfoPanel>

          <InfoPanel>
            <InfoPanelTitle>💪 优势</InfoPanelTitle>
            <TagList>
              {gameState.character.strengths.map((strength, i) => (
                <Tag key={i} type="strength">{strength}</Tag>
              ))}
            </TagList>
          </InfoPanel>

          <InfoPanel>
            <InfoPanelTitle>⚠️ 挑战</InfoPanelTitle>
            <TagList>
              {gameState.character.challenges.map((challenge, i) => (
                <Tag key={i} type="challenge">{challenge}</Tag>
              ))}
            </TagList>
          </InfoPanel>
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

            {unlockedAchievements.length > 0 && (
              <AchievementsSection>
                <AchievementsTitle>🏆 获得成就</AchievementsTitle>
                <AchievementList>
                  {unlockedAchievements.map(a => (
                    <AchievementItem key={a.id}>
                      <AchievementName>{a.title}</AchievementName>
                      <AchievementDesc>{a.description}</AchievementDesc>
                    </AchievementItem>
                  ))}
                </AchievementList>
              </AchievementsSection>
            )}

            <div style={{ marginTop: '2rem' }}>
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

      {showAchievement && (
        <AchievementPopup>
          <AchievementPopupTitle>🏆 解锁成就</AchievementPopupTitle>
          <AchievementPopupName>{showAchievement.title}</AchievementPopupName>
          <AchievementPopupDesc>{showAchievement.description}</AchievementPopupDesc>
        </AchievementPopup>
      )}
    </Container>
  );
};

export default GamePage;
