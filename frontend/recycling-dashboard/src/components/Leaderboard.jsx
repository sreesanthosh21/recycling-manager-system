import { Table, Title } from '@mantine/core';

export default function Leaderboard({ data }) {
  return (
    <>
      <Title order={3} mt="md" mb="sm">
        Leaderboard
      </Title>

      <Table striped highlightOnHover>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Total Score</th>
          </tr>
        </thead>
        <tbody>
          {data
            .sort((a, b) => b.total - a.total)
            .map((c, index) => (
              <tr key={c.id}>
                <td>{index + 1}</td>
                <td>{c.name}</td>
                <td>{c.total}</td>
              </tr>
            ))}
        </tbody>
      </Table>
    </>
  );
}
