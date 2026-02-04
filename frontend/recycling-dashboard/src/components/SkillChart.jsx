import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';
import { Title } from '@mantine/core';

export default function SkillChart({ data }) {
  return (
    <>
      <Title order={3} mt="md" mb="sm">
        Skill Comparison (Top 10 Candidates)
      </Title>

      <BarChart
        width={900}          // 🔑 wider chart
        height={400}
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 80 }} // 🔑 space for labels
        barGap={6}
        barCategoryGap={20}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="name"
          interval={0}        // 🔑 force ALL names
          angle={-30}         // 🔑 rotate labels
          textAnchor="end"
        />
        <YAxis />
        <Tooltip />
        <Legend />

        <Bar dataKey="crisis" fill="#ff6b6b" barSize={18} />
        <Bar dataKey="sustainability" fill="#51cf66" barSize={18} />
        <Bar dataKey="motivation" fill="#339af0" barSize={18} />
      </BarChart>
    </>
  );
}
