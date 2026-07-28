/**
 * Predictive HR Attrition Analytics & Retention Engine
 */

export function calculateAttritionRisk(employee) {
  let riskScore = 15; // Base baseline risk (15%)
  const riskFactors = [];
  const mitigationActions = [];

  // Overtime impact (High weighting +35%)
  if (employee.overtime === "Yes") {
    riskScore += 35;
    riskFactors.push({ factor: "Excessive Overtime Workload", impact: "+35%" });
    mitigationActions.push("Implement workload cap & assign 0.5 FTE supporting resource.");
  }

  // Work-Life Balance (1 = Poor, 4 = Best)
  if (Number(employee.workLifeBalance) === 1) {
    riskScore += 25;
    riskFactors.push({ factor: "Severe Work-Life Balance Strain (Level 1)", impact: "+25%" });
    mitigationActions.push("Offer 2 days/week hybrid remote option & flexible working hours.");
  } else if (Number(employee.workLifeBalance) === 2) {
    riskScore += 12;
    riskFactors.push({ factor: "Below Average Work-Life Balance", impact: "+12%" });
  }

  // Monthly Salary benchmark
  if (Number(employee.salary) < 8000) {
    riskScore += 20;
    riskFactors.push({ factor: "Salary Below Market Median ($8,000/mo)", impact: "+20%" });
    mitigationActions.push("Re-index compensation package with 12-15% salary adjustment.");
  }

  // Long Commute Distance (> 15 miles)
  if (Number(employee.distanceMiles) > 15) {
    riskScore += 15;
    riskFactors.push({ factor: "High Commute Burden (>15 miles)", impact: "+15%" });
    mitigationActions.push("Provide travel stipend / remote work flexibility.");
  }

  // Promotion Stagnation (> 2 years without promotion)
  if (Number(employee.yearsSincePromotion) >= 3) {
    riskScore += 18;
    riskFactors.push({ factor: "Career Stagnation (3+ Yrs Without Promotion)", impact: "+18%" });
    mitigationActions.push("Fast-track career advancement review & senior mentorship program.");
  }

  // Job Satisfaction (1-2 low)
  if (Number(employee.jobSat) <= 2) {
    riskScore += 15;
    riskFactors.push({ factor: "Low Job Satisfaction (Rating ≤ 2)", impact: "+15%" });
    mitigationActions.push("Conduct 1-on-1 stay interview to address team role alignment.");
  }

  // Cap risk score between 5% and 98%
  const finalRiskScore = Math.min(Math.max(riskScore, 5), 98);

  let riskTier = "Low Risk";
  let tierColor = "#10b981"; // Emerald

  if (finalRiskScore >= 70) {
    riskTier = "CRITICAL RISK";
    tierColor = "#ef4444"; // Red
  } else if (finalRiskScore >= 45) {
    riskTier = "Moderate Risk";
    tierColor = "#f59e0b"; // Amber
  }

  // Estimate Replacement Cost
  const replacementCost = Math.round(Number(employee.salary) * 6 * 1.5);

  return {
    riskScore: finalRiskScore,
    riskTier,
    tierColor,
    riskFactors,
    mitigationActions,
    replacementCost
  };
}

export function getDepartmentAttritionSummary(hrData) {
  const depts = {};

  hrData.forEach(emp => {
    if (!depts[emp.dept]) {
      depts[emp.dept] = {
        dept: emp.dept,
        totalHeadcount: 0,
        attritionCount: 0,
        overtimeCount: 0,
        totalSalary: 0,
        avgRiskScore: 0
      };
    }
    const d = depts[emp.dept];
    d.totalHeadcount += 1;
    if (emp.attrition === "Yes") d.attritionCount += 1;
    if (emp.overtime === "Yes") d.overtimeCount += 1;
    d.totalSalary += emp.salary;
    d.avgRiskScore += emp.riskScore;
  });

  return Object.values(depts).map(d => ({
    ...d,
    attritionRate: Math.round((d.attritionCount / d.totalHeadcount) * 100),
    overtimeRate: Math.round((d.overtimeCount / d.totalHeadcount) * 100),
    avgSalary: Math.round(d.totalSalary / d.totalHeadcount),
    avgRiskScore: Math.round(d.avgRiskScore / d.totalHeadcount)
  }));
}
