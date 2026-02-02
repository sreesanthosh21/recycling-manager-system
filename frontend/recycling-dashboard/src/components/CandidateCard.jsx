import { Card, Text } from '@mantine/core';

export default function CandidateCard({ candidate }) {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Text fw={700}>{candidate.name}</Text>
      <Text size="sm">Experience: {candidate.experience} years</Text>
      <Text size="sm">Crisis Management: {candidate.crisis}</Text>
      <Text size="sm">Sustainability: {candidate.sustainability}</Text>
      <Text size="sm">Team Motivation: {candidate.motivation}</Text>
    </Card>
  );
}
