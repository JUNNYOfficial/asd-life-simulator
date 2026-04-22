import React, { useState } from 'react';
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
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  text-align: center;
  background: linear-gradient(90deg, #e94560, #ff6b6b, #feca57);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: #a0a0a0;
  margin-bottom: 3rem;
  text-align: center;
`;

const Form = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  padding: 2.5rem;
  max-width: 500px;
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const FormGroup = styled.div`
  margin-bottom: 2rem;
`;

const Label = styled.label`
  display: block;
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: #f0f0f0;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.875rem 1rem;
  font-size: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #e94560;
    background: rgba(255, 255, 255, 0.08);
  }

  &::placeholder {
    color: #666;
  }
`;

const GenderGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
`;

const GenderOption = styled.button<{ selected: boolean }>`
  padding: 1rem;
  border: 2px solid ${props => props.selected ? '#e94560' : 'rgba(255, 255, 255, 0.1)'};
  border-radius: 12px;
  background: ${props => props.selected ? 'rgba(233, 69, 96, 0.15)' : 'rgba(255, 255, 255, 0.05)'};
  color: ${props => props.selected ? '#e94560' : '#d0d0d0'};
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
  font-weight: ${props => props.selected ? 'bold' : 'normal'};

  &:hover {
    border-color: #e94560;
    background: rgba(233, 69, 96, 0.1);
  }
`;

const StartButton = styled.button`
  width: 100%;
  padding: 1rem;
  font-size: 1.2rem;
  font-weight: bold;
  border: none;
  border-radius: 12px;
  background: linear-gradient(90deg, #e94560, #ff6b6b);
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(233, 69, 96, 0.4);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const BackButton = styled.button`
  position: absolute;
  top: 2rem;
  left: 2rem;
  padding: 0.5rem 1rem;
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

const InfoBox = styled.div`
  background: rgba(254, 202, 87, 0.1);
  border: 1px solid rgba(254, 202, 87, 0.3);
  border-radius: 10px;
  padding: 1rem;
  margin-bottom: 2rem;
  font-size: 0.9rem;
  color: #feca57;
  line-height: 1.6;
`;

const CreateCharacterPage: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('other');

  const handleStart = () => {
    if (name.trim()) {
      // 将角色信息存储到 localStorage
      localStorage.setItem('asdGameCharacter', JSON.stringify({ name: name.trim(), gender }));
      navigate('/game');
    }
  };

  return (
    <Container>
      <BackButton onClick={() => navigate('/')}>
        ← 返回
      </BackButton>

      <Title>创建角色</Title>
      <Subtitle>开始你的 ASD 人生旅程</Subtitle>

      <Form>
        <InfoBox>
          💡 ASD（自闭症谱系障碍）是一种神经发育多样性，每个人的表现都不同。
          在这个模拟器中，你的角色将拥有随机的 ASD 特征组合，
          体验独特的人生旅程。
        </InfoBox>

        <FormGroup>
          <Label>角色姓名</Label>
          <Input
            type="text"
            placeholder="输入角色姓名..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={20}
          />
        </FormGroup>

        <FormGroup>
          <Label>性别</Label>
          <GenderGrid>
            <GenderOption
              selected={gender === 'male'}
              onClick={() => setGender('male')}
            >
              ♂ 男性
            </GenderOption>
            <GenderOption
              selected={gender === 'female'}
              onClick={() => setGender('female')}
            >
              ♀ 女性
            </GenderOption>
            <GenderOption
              selected={gender === 'other'}
              onClick={() => setGender('other')}
            >
              ⚧ 其他
            </GenderOption>
          </GenderGrid>
        </FormGroup>

        <StartButton
          onClick={handleStart}
          disabled={!name.trim()}
        >
          开始人生模拟
        </StartButton>
      </Form>
    </Container>
  );
};

export default CreateCharacterPage;
