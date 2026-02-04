# Recycling Production Line Manager Selection System

## Overview
This project is a minimal system to evaluate and rank candidates
for a recycling production line manager role.

## Tech Stack
- MySQL
- Node.js (Faker.js)
- React + Vite
- Mantine UI
- Recharts

## Database Design
The database consists of candidates, evaluations, and rankings tables
with foreign key constraints and ranking logic.

## AI Evaluation
Candidate evaluations are generated using structured AI prompts.
Mock AI responses are used to simulate AI-based scoring as permitted
by the assignment.

## Candidate Data Generation
40 realistic candidate profiles were generated using Faker.js.
The generated output is stored in candidates.json and used as the base
for evaluation and ranking logic.

## Dashboard
A React + Mantine dashboard displays:
- Candidate leaderboard
- Candidate profile cards
- Skill comparison chart

## Setup Instructions
1. Run schema.sql in MySQL
2. Run sample-data.sql
3. Start frontend using `npm run dev`


