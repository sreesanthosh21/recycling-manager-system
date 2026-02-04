import { Card, Text, Badge } from '@mantine/core';

export default function CandidateCard({ candidate }) {
  const employeeId = `EMP-${String(candidate.id).padStart(3, '0')}`;

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      {/* Employee ID badge */}
      <Badge color="blue" mb="xs">
        {employeeId}
      </Badge>

      <Text fw={700}>{candidate.name}</Text>
      <Text size="sm">Experience: {candidate.experience} years</Text>
      <Text size="sm">Crisis Management: {candidate.crisis}</Text>
      <Text size="sm">Sustainability: {candidate.sustainability}</Text>
      <Text size="sm">Team Motivation: {candidate.motivation}</Text>
      <Text size="sm" fw={600} mt="xs">
        Total Score: {candidate.total}
      </Text>
    </Card>
  );
}
