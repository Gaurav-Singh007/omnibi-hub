// HR Employee Attrition & Retention Dataset (200 Employee Records)

const depts = ["Sales", "Research & Development", "Engineering", "Human Resources", "Finance", "Operations"];
const roles = [
  "Sales Executive", "Senior Scientist", "DevOps Lead", "HR Business Partner",
  "Frontend Architect", "Financial Analyst", "Sales Director", "Data Scientist",
  "Logistics Manager", "QA Lead", "Account Executive", "Senior Accountant"
];

function generateHrData(count = 200) {
  const firstNames = ["David", "Jennifer", "Marcus", "Samantha", "Robert", "Elena", "James", "Priya", "Alexandre", "Chloe", "Tariq", "Hannah"];
  const lastNames = ["Miller", "Adams", "Chen", "Taylor", "Kowalski", "Rostova", "Thorne", "Patel", "Dubois", "Bennett", "Mansoor", "Schmidt"];

  const list = [];
  for (let i = 1; i <= count; i++) {
    const fn = firstNames[i % firstNames.length];
    const ln = lastNames[(i * 3) % lastNames.length];
    const name = `${fn} ${ln} #${i}`;

    const overtime = i % 3 === 0 ? "Yes" : "No";
    const salary = Math.floor(5500 + ((i * 311) % 15000));
    const distanceMiles = Math.floor(2 + ((i * 7) % 35));
    const workLifeBalance = (i % 4) + 1;
    const jobSat = ((i * 2) % 4) + 1;
    const envSat = ((i * 3) % 4) + 1;
    const yearsAtCompany = Math.floor(1 + ((i * 2) % 15));
    const yearsSincePromotion = Math.floor((i % 6));

    // Calculate attrition based on overtime, salary, distance
    let attrition = "No";
    let riskScore = 15;
    if (overtime === "Yes") riskScore += 30;
    if (workLifeBalance === 1) riskScore += 25;
    if (salary < 7500) riskScore += 20;
    if (distanceMiles > 18) riskScore += 15;

    if (riskScore >= 65) attrition = "Yes";

    list.push({
      id: `EMP-${100 + i}`,
      name,
      dept: depts[i % depts.length],
      role: roles[i % roles.length],
      age: 24 + (i % 30),
      salary,
      overtime,
      distanceMiles,
      workLifeBalance,
      jobSat,
      envSat,
      perfRating: 3 + (i % 2),
      yearsAtCompany,
      yearsInRole: Math.min(yearsAtCompany, 1 + (i % 5)),
      yearsSincePromotion,
      attrition,
      riskScore: Math.min(riskScore, 95)
    });
  }

  return list;
}

export const mockHrData = generateHrData(200);
