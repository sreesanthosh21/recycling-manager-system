import { Container, Grid, Title } from '@mantine/core';
import { candidates } from './data/candidates';
import Leaderboard from './components/Leaderboard';
import CandidateCard from './components/CandidateCard';
import SkillChart from './components/SkillChart';

export default function App() {
  return (
    <Container>
      <Title align="center" my="md">
        Recycling Manager Dashboard
      </Title>

      <Leaderboard data={candidates} />

      <Grid mt="md">
        {candidates.map((c) => (
          <Grid.Col span={4} key={c.id}>
            <CandidateCard candidate={c} />
          </Grid.Col>
        ))}
      </Grid>

      <SkillChart data={candidates} />
    </Container>
  );
}
