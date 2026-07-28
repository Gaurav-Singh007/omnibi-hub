// Enterprise Sales Performance Dataset (1,000+ Realistic Enterprise Transactions)

const regions = [
  { name: "North America", countries: ["USA", "Canada", "Mexico"] },
  { name: "Europe", countries: ["Germany", "UK", "France", "Netherlands", "Sweden"] },
  { name: "APAC", countries: ["Singapore", "Japan", "Australia", "India", "South Korea"] },
  { name: "LATAM", countries: ["Brazil", "Colombia", "Chile", "Argentina"] },
  { name: "Middle East", countries: ["UAE", "Saudi Arabia", "Qatar"] }
];

const categories = [
  { name: "AI Copilots", products: [{ name: "Enterprise AI Suite v4", price: 3500, cost: 1050 }, { name: "AI Analytics Pro", price: 2800, cost: 840 }] },
  { name: "Cloud Storage", products: [{ name: "Hyperscale Cloud Storage 50TB", price: 1200, cost: 480 }, { name: "Hyperscale Cloud Storage 100TB", price: 2200, cost: 880 }] },
  { name: "Enterprise Software", products: [{ name: "OmniERP Suite Ultimate", price: 18000, cost: 5400 }, { name: "OmniERP Light", price: 4500, cost: 1350 }] },
  { name: "Hardware Kits", products: [{ name: "Edge IoT Controller Hub", price: 850, cost: 425 }, { name: "Server Rack Cluster Module", price: 4200, cost: 2100 }] },
  { name: "Consulting", products: [{ name: "BI Architecture Audit", price: 12500, cost: 3125 }, { name: "Cloud Security Blueprint", price: 15000, cost: 3750 }] }
];

const salesReps = ["Sarah Jenkins", "Marc Vance", "Kenji Sato", "Elena Gomez", "Michael Scott", "Oliver Smith", "Tariq Al-Mansoor", "Aarav Sharma", "Chloe Dubois"];
const customerTypes = ["Enterprise", "Mid-Market", "SMB", "Government"];

function generateSalesData(count = 1000) {
  const data = [];
  const startDate = new Date(2024, 0, 1).getTime();
  const endDate = new Date(2024, 11, 31).getTime();

  for (let i = 1; i <= count; i++) {
    const time = startDate + ((endDate - startDate) * (i / count));
    const d = new Date(time);
    const dateStr = d.toISOString().slice(0, 10);

    const month = d.getMonth();
    const quarter = `Q${Math.floor(month / 3) + 1}`;

    const regObj = regions[i % regions.length];
    const country = regObj.countries[i % regObj.countries.length];

    const catObj = categories[i % categories.length];
    const prodObj = catObj.products[i % catObj.products.length];

    const unitsSold = Math.floor(10 + ((i * 37) % 180));
    const discount = Math.round(((i % 5) * 0.03) * 100) / 100;
    const grossPrice = prodObj.price * (1 - discount);
    const revenue = Math.round(unitsSold * grossPrice);
    const totalCost = Math.round(unitsSold * prodObj.cost);
    const profit = Math.max(revenue - totalCost, 500);

    data.push({
      id: `SO-${1000 + i}`,
      date: dateStr,
      quarter,
      region: regObj.name,
      country,
      category: catObj.name,
      product: prodObj.name,
      salesRep: salesReps[i % salesReps.length],
      unitsSold,
      unitPrice: prodObj.price,
      revenue,
      cost: totalCost,
      profit,
      discount,
      customerType: customerTypes[i % customerTypes.length]
    });
  }

  return data;
}

export const mockSalesData = generateSalesData(1000);
