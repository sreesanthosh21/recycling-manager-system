import { BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { Title } from '@mantine/core';

export default function SkillChart({ data }) {
  return (
    <>
      <Title order={3} mt="md">
        Skill Comparison
      </Title>

      <BarChart width={500} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="crisis" />
        <Bar dataKey="sustainability" />
        <Bar dataKey="motivation" />
      </BarChart>
    </>
  );
}
