import { faker } from '@faker-js/faker';
import fs from 'fs';

let candidates = [];

for (let i = 1; i <= 40; i++) {
  candidates.push({
    name: faker.person.fullName(),
    experience: faker.number.int({ min: 2, max: 15 }),
    skills: faker.helpers.arrayElements(
      ['Leadership', 'Sustainability', 'Crisis Handling', 'Lean', 'Safety'],
      3
    ).join(', ')
  });
}

fs.writeFileSync('candidates.json', JSON.stringify(candidates, null, 2));
console.log('40 candidates generated');
