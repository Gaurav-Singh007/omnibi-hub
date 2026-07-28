/**
 * In-Browser SQL Query Engine for OmniBI Hub
 * Supports SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT, aggregations (SUM, AVG, COUNT, MAX, MIN)
 */

export function executeSqlQuery(queryStr, tables) {
  try {
    const raw = queryStr.trim();
    if (!raw) return { success: false, error: "Empty query string provided." };

    // Clean query string
    const q = raw.replace(/\s+/g, " ");

    // Determine target table
    const fromMatch = q.match(/FROM\s+([a-zA-Z0-9_]+)/i);
    if (!fromMatch) {
      return { success: false, error: "SQL Syntax Error: Missing 'FROM <table>' clause. Available tables: customers, sales, hr_employees." };
    }

    const tableName = fromMatch[1].toLowerCase();
    let data = tables[tableName];

    if (!data) {
      return { success: false, error: `Table '${tableName}' not found. Available tables: ${Object.keys(tables).join(", ")}` };
    }

    let rows = [...data];

    // Handle WHERE clause (basic condition filtering)
    const whereMatch = q.match(/WHERE\s+(.*?)(?:GROUP BY|ORDER BY|LIMIT|$)/i);
    if (whereMatch) {
      const conditionStr = whereMatch[1].trim();
      rows = filterRowsByWhere(rows, conditionStr);
    }

    // Handle GROUP BY clause
    const groupByMatch = q.match(/GROUP BY\s+([a-zA-Z0-9_,\s]+)(?:ORDER BY|LIMIT|$)/i);
    const selectMatch = q.match(/SELECT\s+(.*?)\s+FROM/i);
    const selectFields = selectMatch ? selectMatch[1].trim() : "*";

    if (groupByMatch) {
      const groupCols = groupByMatch[1].split(",").map(c => c.trim());
      rows = performGroupBy(rows, groupCols, selectFields);
    } else if (selectFields !== "*") {
      rows = projectSelectFields(rows, selectFields);
    }

    // Handle ORDER BY clause
    const orderByMatch = q.match(/ORDER BY\s+([a-zA-Z0-9_]+)(?:\s+(ASC|DESC))?/i);
    if (orderByMatch) {
      const col = orderByMatch[1].trim();
      const dir = orderByMatch[2] ? orderByMatch[2].toUpperCase() : "ASC";
      rows.sort((a, b) => {
        let valA = a[col];
        let valB = b[col];
        if (typeof valA === "string") valA = valA.toLowerCase();
        if (typeof valB === "string") valB = valB.toLowerCase();
        if (valA < valB) return dir === "ASC" ? -1 : 1;
        if (valA > valB) return dir === "ASC" ? 1 : -1;
        return 0;
      });
    }

    // Handle LIMIT clause
    const limitMatch = q.match(/LIMIT\s+(\d+)/i);
    if (limitMatch) {
      const limitVal = parseInt(limitMatch[1], 10);
      rows = rows.slice(0, limitVal);
    }

    const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

    return {
      success: true,
      columns,
      data: rows,
      rowCount: rows.length,
      executedQuery: raw
    };
  } catch (err) {
    return { success: false, error: `Execution Error: ${err.message}` };
  }
}

function filterRowsByWhere(rows, conditionStr) {
  // Supports basic operators: =, !=, >, <, >=, <=, LIKE
  return rows.filter(row => {
    try {
      if (conditionStr.includes(">=")) {
        const [col, val] = conditionStr.split(">=").map(s => s.trim().replace(/['"]/g, ""));
        return Number(row[col]) >= Number(val);
      }
      if (conditionStr.includes("<=")) {
        const [col, val] = conditionStr.split("<=").map(s => s.trim().replace(/['"]/g, ""));
        return Number(row[col]) <= Number(val);
      }
      if (conditionStr.includes(">")) {
        const [col, val] = conditionStr.split(">").map(s => s.trim().replace(/['"]/g, ""));
        return Number(row[col]) > Number(val);
      }
      if (conditionStr.includes("<")) {
        const [col, val] = conditionStr.split("<").map(s => s.trim().replace(/['"]/g, ""));
        return Number(row[col]) < Number(val);
      }
      if (conditionStr.includes("!=") || conditionStr.includes("<>")) {
        const [col, val] = conditionStr.split(/!=|<>/).map(s => s.trim().replace(/['"]/g, ""));
        return String(row[col]).toLowerCase() !== String(val).toLowerCase();
      }
      if (conditionStr.includes("=")) {
        const [col, val] = conditionStr.split("=").map(s => s.trim().replace(/['"]/g, ""));
        return String(row[col]).toLowerCase() === String(val).toLowerCase();
      }
      if (/LIKE/i.test(conditionStr)) {
        const parts = conditionStr.split(/LIKE/i);
        const col = parts[0].trim();
        const val = parts[1].trim().replace(/['"%]/g, "").toLowerCase();
        return String(row[col]).toLowerCase().includes(val);
      }
      return true;
    } catch (e) {
      return true;
    }
  });
}

function performGroupBy(rows, groupCols, selectFields) {
  const groups = {};
  
  rows.forEach(row => {
    const key = groupCols.map(c => row[c]).join(" | ");
    if (!groups[key]) groups[key] = [];
    groups[key].push(row);
  });

  const result = [];
  const fields = selectFields.split(",").map(f => f.trim());

  Object.entries(groups).forEach(([key, groupRows]) => {
    const out = {};
    const first = groupRows[0];

    fields.forEach(field => {
      // Aggregation checks: SUM(col), AVG(col), COUNT(*), MAX(col), MIN(col)
      const sumMatch = field.match(/SUM\((.*?)\)/i);
      const avgMatch = field.match(/AVG\((.*?)\)/i);
      const countMatch = field.match(/COUNT\((.*?)\)/i);
      const maxMatch = field.match(/MAX\((.*?)\)/i);
      const minMatch = field.match(/MIN\((.*?)\)/i);

      if (sumMatch) {
        const col = sumMatch[1].trim();
        const alias = field.includes(" AS ") ? field.split(/AS/i)[1].trim() : `SUM_${col}`;
        const total = groupRows.reduce((acc, r) => acc + (Number(r[col]) || 0), 0);
        out[alias] = Math.round(total * 100) / 100;
      } else if (avgMatch) {
        const col = avgMatch[1].trim();
        const alias = field.includes(" AS ") ? field.split(/AS/i)[1].trim() : `AVG_${col}`;
        const total = groupRows.reduce((acc, r) => acc + (Number(r[col]) || 0), 0);
        out[alias] = Math.round((total / groupRows.length) * 100) / 100;
      } else if (countMatch) {
        const alias = field.includes(" AS ") ? field.split(/AS/i)[1].trim() : `COUNT`;
        out[alias] = groupRows.length;
      } else if (maxMatch) {
        const col = maxMatch[1].trim();
        const alias = field.includes(" AS ") ? field.split(/AS/i)[1].trim() : `MAX_${col}`;
        out[alias] = Math.max(...groupRows.map(r => Number(r[col]) || 0));
      } else if (minMatch) {
        const col = minMatch[1].trim();
        const alias = field.includes(" AS ") ? field.split(/AS/i)[1].trim() : `MIN_${col}`;
        out[alias] = Math.min(...groupRows.map(r => Number(r[col]) || 0));
      } else {
        // Standard column
        const colName = field.includes(" AS ") ? field.split(/AS/i)[0].trim() : field;
        out[field] = first[colName] !== undefined ? first[colName] : key;
      }
    });

    result.push(out);
  });

  return result;
}

function projectSelectFields(rows, selectFields) {
  if (selectFields === "*") return rows;
  const cols = selectFields.split(",").map(c => c.trim());
  return rows.map(r => {
    const out = {};
    cols.forEach(col => {
      if (r[col] !== undefined) out[col] = r[col];
    });
    return out;
  });
}
