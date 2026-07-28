# 🚀 OmniBI Hub - Personal Business Intelligence & Predictive Analytics Project

Created & Maintained by **Gaurav Singh** ([@Gaurav-Singh007](https://github.com/Gaurav-Singh007))

Welcome to **OmniBI Hub**! This is a hands-on portfolio project I built to combine four essential tools used in modern data analytics and business intelligence: **Excel**, **SQL**, **Python (Machine Learning)**, and **Power BI/Tableau dashboard design**.

---

## 💡 Why I Built This Project

While working on business analytics case studies, I noticed that sales teams, marketing departments, and HR management often work in isolated silos with different tools:
- **Sales teams** rely heavily on Excel spreadsheets and Power BI dashboards.
- **Marketing teams** run SQL queries on customer databases and build Python ML clustering models.
- **HR teams** struggle to predict employee turnover before key staff members leave.

I wanted to solve this by creating **a single web platform** that brings all three domain workflows together into an interactive, intuitive dashboard.

---

## 🌟 Key Features & What I Built

### 1. 📊 Sales Performance & Financial Analytics
- Built interactive financial KPI cards for **Revenue**, **Net Profit**, **Profit Margin %**, and **Units Sold**.
- Created dynamic geographic filters across 5 global regions (*North America, Europe, APAC, LATAM, Middle East*).
- Added an **Excel Spreadsheet Exporter** (`.xlsx`) using SheetJS and built an **Excel Formula Reference** modal explaining how `SUMIFS`, `VLOOKUP`, and `XLOOKUP` formulas calculate these metrics.

### 2. 🎯 Customer Segmentation (SQL Studio + Python ML)
- **Interactive SQL Sandbox**: I implemented an in-browser SQL query parser where users can run live queries (`SELECT`, `WHERE`, `GROUP BY`, `ORDER BY`, `SUM`, `AVG`) directly on customer transaction tables.
- **Python RFM K-Means Clustering**: Built a visual Python analytics script that calculates **Recency, Frequency, & Monetary (RFM)** scores, computes K-Means cluster centroids, and categorizes buyers into 4 distinct personas (*Champions, Loyalists, At-Risk, Lost*).
- **Targeted Marketing Strategies**: Generated tailored retention campaigns for each customer segment.

### 3. 👥 HR Staff Attrition & Retention Risk Predictor
- Analyzed key drivers behind employee turnover: **Overtime workload**, **Salary benchmarks**, **Commute distance**, and **Promotion stagnation**.
- Built an **Interactive Risk Calculator** where HR managers can adjust employee attributes in real-time to calculate an **Attrition Risk Score (%)**, estimated replacement costs ($), and actionable retention strategies.

### 4. 🎛️ Data Studio & Custom CSV Upload
- Added a raw dataset inspector for 1,000+ rows and a custom CSV file uploader to test the platform with custom datasets.

---

## 🧠 Challenges I Faced & Solutions

1. **Running SQL in the browser**:
   - *Challenge*: Executing SQL queries client-side without needing a heavy backend SQL database.
   - *Solution*: I wrote a custom lightweight SQL query engine in JavaScript that parses standard SQL clauses (`SELECT`, `WHERE`, `GROUP BY`, `SUM`, `COUNT`) and filters JavaScript object arrays dynamically.

2. **Simulating Python ML Execution visually**:
   - *Challenge*: Presenting machine learning clustering output in an easy-to-understand visual format.
   - *Solution*: I computed RFM feature scaling and cluster centroids in JavaScript while presenting the actual Python `scikit-learn` script so viewers can follow the machine learning logic step-by-step.

---

## 🛠️ Tech Stack Used

- **Frontend**: React 18, Vite, Custom Glassmorphism CSS
- **Charts & Data Viz**: Recharts, Lucide React Icons
- **Data Export & Import**: SheetJS (`xlsx`)
- **Query & ML Logic**: Custom In-browser SQL engine & Python RFM K-Means logic

---

## 🚀 How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/Gaurav-Singh007/omnibi-hub.git
   cd omnibi-hub
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

---

## 🤝 Connect with Me

- **GitHub**: [@Gaurav-Singh007](https://github.com/Gaurav-Singh007)
- Feedback, suggestions, and pull requests are always welcome!
