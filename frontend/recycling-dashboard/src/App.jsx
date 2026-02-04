import { candidates } from './data/candidates';
import Leaderboard from './components/Leaderboard';
import CandidateCard from './components/CandidateCard';
import SkillChart from './components/SkillChart';
import { Grid } from '@mantine/core';

function App() {
  // 1️⃣ Sort candidates by total score
  const sortedCandidates = [...candidates].sort(
    (a, b) => b.total - a.total
  );

  // 2️⃣ Take ONLY top 10
  const top10Candidates = sortedCandidates.slice(0, 10);

  return (
    <>
      {/* Leaderboard uses Top 10 */}
      <Leaderboard data={top10Candidates} />

      {/* Skill chart uses SAME Top 10 */}
      <SkillChart data={top10Candidates} />

      {/* Cards can show all 40 */}
      <Grid mt="md">
        {candidates.map(candidate => (
          <Grid.Col span={4} key={candidate.id}>
            <CandidateCard candidate={candidate} />
          </Grid.Col>
        ))}
      </Grid>
    </>
  );
}

export default App;
