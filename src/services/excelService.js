import * as XLSX from 'xlsx';

/**
 * Export data array to an Excel (.xlsx) file
 */
export function exportToExcel(data, fileName = "OmniBI_Report", sheetName = "AnalyticsData") {
  try {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    
    // Auto-fit column widths
    const colWidths = Object.keys(data[0] || {}).map(key => ({
      wch: Math.max(key.length, 15)
    }));
    worksheet['!cols'] = colWidths;

    XLSX.writeFile(workbook, `${fileName}_${new Date().toISOString().slice(0, 10)}.xlsx`);
    return { success: true };
  } catch (err) {
    console.error("Excel Export Error:", err);
    return { success: false, error: err.message };
  }
}

/**
 * Generate Excel Formulas for Sales & Finance Analysis
 */
export function getExcelFormulas() {
  return [
    {
      title: "Total Revenue by Region (SUMIFS)",
      formula: `=SUMIFS(SalesData!H:H, SalesData!D:D, "North America")`,
      description: "Calculates total revenue column (H) where Region column (D) matches 'North America'."
    },
    {
      title: "High-Margin Product Lookup (XLOOKUP)",
      formula: `=XLOOKUP("Enterprise AI Suite v4", SalesData!F:F, SalesData!I:I, "Not Found")`,
      description: "Looks up product name in column F and returns exact profit value from column I."
    },
    {
      title: "Regional Profit Margin %",
      formula: `=SUM(SalesData!I:I) / SUM(SalesData!H:H)`,
      description: "Calculates total net profit divided by total gross revenue formatted as Percentage."
    },
    {
      title: "Employee Attrition Count (COUNTIFS)",
      formula: `=COUNTIFS(HRData!O:O, "Yes", HRData!F:F, "Yes")`,
      description: "Counts total staff turnover (Col O = 'Yes') who worked overtime (Col F = 'Yes')."
    }
  ];
}
