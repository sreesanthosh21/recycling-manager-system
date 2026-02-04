const randomScore = () => Math.floor(Math.random() * 10) + 1;

/* Existing + Tamil Names Combined */
const names = [
  // Existing (English / Common Indian)
  "Arjun Kumar", "Priya Sharma", "Rahul Mehta", "Sneha Iyer",
  "Vikram Rao", "Ananya Gupta", "Rohit Verma", "Kavya Nair",
  "Amit Patel", "Neha Singh", "Suresh Reddy", "Pooja Malhotra",
  "Kiran Das", "Mehul Jain", "Divya Menon", "Rakesh Khanna",
  "Suresh Kumar", "Karthik Raj", "Vigneshwaran", "Balaji Murugan",
  "Saravanan", "Ramesh Pandian", "Arun Prakash", "Gokul Krishnan",
  "Senthil Kumar", "Dinesh Babu", "Muthukumar", "Prakash Raj",
  "Manikandan", "Sathish Kumar", "Ravi Shankar", "Ilango Selvan",
  "Priyadharshini", "Keerthana", "Anitha Devi", "Meena Lakshmi",
  "Kavitha", "Revathi", "Janani", "Deepa"
];

// Limit to exactly 40 candidates
const finalNames = names.slice(0, 40);

export const candidates = finalNames.map((name, index) => {
  const crisis = randomScore();
  const sustainability = randomScore();
  const motivation = randomScore();

  return {
    id: index + 1,
    name,
    experience: Math.floor(Math.random() * 15) + 1,
    crisis,
    sustainability,
    motivation,
    total: crisis + sustainability + motivation
  };
});
