USE recycling_hr;

INSERT INTO candidates (name, experience, skills) VALUES
('Arjun Kumar', 8, 'Leadership, Safety, Lean'),
('Priya Sharma', 6, 'Sustainability, Team Management'),
('Rahul Mehta', 10, 'Crisis Handling, Operations');

INSERT INTO evaluations (candidate_id, crisis_management, sustainability, team_motivation)
VALUES
(1, 8, 9, 7),
(2, 7, 8, 8),
(3, 9, 6, 9),
(4, 6, 7, 8),
(5, 8, 8, 9);
