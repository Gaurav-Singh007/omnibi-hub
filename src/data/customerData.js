// Customer Segmentation RFM Dataset (250+ Enterprise Customer Profiles)

const industries = ["Logistics", "Healthcare", "Banking", "Government", "Utilities", "Entertainment", "Retail", "Technology", "Manufacturing", "Automotive", "Mining", "Aerospace"];
const regions = ["North America", "Europe", "APAC", "LATAM", "Middle East"];

function generateCustomerData(count = 250) {
  const list = [];
  const companyPrefixes = ["Acme", "BioTech", "Apex", "CyberSec", "Solaris", "Nexus", "Omni", "Vanguard", "Hyperion", "Atlas", "Boreal", "Crestview", "Delta", "EcoPack", "Horizon", "InnoSoft"];
  const companySuffixes = ["Global", "Labs", "Group", "Solutions", "Systems", "Heavy", "Tech", "Corp", "Industries"];

  for (let i = 1; i <= count; i++) {
    const p = companyPrefixes[i % companyPrefixes.length];
    const s = companySuffixes[i % companySuffixes.length];
    const name = `${p} ${s} #${i}`;

    const recency = Math.floor(5 + ((i * 19) % 280)); // 5 to 285 days
    const frequency = Math.floor(1 + ((i * 11) % 55)); // 1 to 55 orders
    const monetary = Math.floor(12000 + ((i * 1731) % 650000)); // $12k to $660k

    list.push({
      id: `CUST-${String(i).padStart(3, '0')}`,
      name,
      region: regions[i % regions.length],
      industry: industries[i % industries.length],
      recency,
      frequency,
      monetary,
      age: Math.floor(1 + ((i * 3) % 20)),
      segment: "Standard Customer",
      clusterId: 0
    });
  }

  return list;
}

export const mockCustomerData = generateCustomerData(250);
