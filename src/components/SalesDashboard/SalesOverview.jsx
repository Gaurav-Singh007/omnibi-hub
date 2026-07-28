import React, { useState, useMemo } from 'react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, ShoppingBag, TrendingUp, PieChart as PieIcon, Download, Filter, FileSpreadsheet, ArrowUpRight } from 'lucide-react';
import { exportToExcel, getExcelFormulas } from '../../services/excelService';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

export default function SalesOverview({ salesData }) {
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFormulaModal, setShowFormulaModal] = useState(false);

  // Filter Sales Data
  const filteredData = useMemo(() => {
    return salesData.filter(item => {
      const matchRegion = selectedRegion === 'All' || item.region === selectedRegion;
      const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchRegion && matchCategory;
    });
  }, [salesData, selectedRegion, selectedCategory]);

  // Aggregate Key Performance Metrics
  const metrics = useMemo(() => {
    const totalRevenue = filteredData.reduce((sum, item) => sum + item.revenue, 0);
    const totalProfit = filteredData.reduce((sum, item) => sum + item.profit, 0);
    const totalUnits = filteredData.reduce((sum, item) => sum + item.unitsSold, 0);
    const avgMargin = totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : 0;
    const avgDiscount = (filteredData.reduce((sum, item) => sum + item.discount, 0) / (filteredData.length || 1) * 100).toFixed(1);

    return { totalRevenue, totalProfit, totalUnits, avgMargin, avgDiscount };
  }, [filteredData]);

  // Quarter Trend Data
  const trendData = useMemo(() => {
    const quarters = { Q1: { quarter: 'Q1 2024', revenue: 0, profit: 0, units: 0 }, Q2: { quarter: 'Q2 2024', revenue: 0, profit: 0, units: 0 }, Q3: { quarter: 'Q3 2024', revenue: 0, profit: 0, units: 0 }, Q4: { quarter: 'Q4 2024', revenue: 0, profit: 0, units: 0 } };

    filteredData.forEach(item => {
      if (quarters[item.quarter]) {
        quarters[item.quarter].revenue += item.revenue;
        quarters[item.quarter].profit += item.profit;
        quarters[item.quarter].units += item.unitsSold;
      }
    });

    return Object.values(quarters);
  }, [filteredData]);

  // Regional Breakdown Data
  const regionalData = useMemo(() => {
    const map = {};
    filteredData.forEach(item => {
      if (!map[item.region]) {
        map[item.region] = { region: item.region, revenue: 0, profit: 0, units: 0 };
      }
      map[item.region].revenue += item.revenue;
      map[item.region].profit += item.profit;
      map[item.region].units += item.unitsSold;
    });
    return Object.values(map);
  }, [filteredData]);

  // Category Breakdown Data for Pie Chart
  const categoryData = useMemo(() => {
    const map = {};
    filteredData.forEach(item => {
      if (!map[item.category]) map[item.category] = 0;
      map[item.category] += item.revenue;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [filteredData]);

  const handleExportExcel = () => {
    const exportRows = filteredData.map(d => ({
      Order_ID: d.id,
      Date: d.date,
      Quarter: d.quarter,
      Region: d.region,
      Country: d.country,
      Category: d.category,
      Product: d.product,
      Sales_Rep: d.salesRep,
      Units_Sold: d.unitsSold,
      Unit_Price: d.unitPrice,
      Gross_Revenue: d.revenue,
      Cost: d.cost,
      Net_Profit: d.profit,
      Discount_Pct: d.discount
    }));

    exportToExcel(exportRows, "OmniBI_Sales_Report", "SalesPerformance");
  };

  const excelFormulas = getExcelFormulas();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '24px' }}>
      
      {/* Top Filter Bar & Actions */}
      <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            <Filter size={16} /> Filters:
          </div>

          <div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginRight: '6px' }}>Region:</span>
            <select className="select-control" value={selectedRegion} onChange={e => setSelectedRegion(e.target.value)}>
              <option value="All">All Regions</option>
              <option value="North America">North America</option>
              <option value="Europe">Europe</option>
              <option value="APAC">APAC</option>
              <option value="LATAM">LATAM</option>
              <option value="Middle East">Middle East</option>
            </select>
          </div>

          <div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginRight: '6px' }}>Category:</span>
            <select className="select-control" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
              <option value="All">All Categories</option>
              <option value="AI Copilots">AI Copilots</option>
              <option value="Enterprise Software">Enterprise Software</option>
              <option value="Cloud Storage">Cloud Storage</option>
              <option value="Hardware Kits">Hardware Kits</option>
              <option value="Consulting">Consulting</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button className="btn-secondary" onClick={() => setShowFormulaModal(true)} style={{ fontSize: '0.82rem' }}>
            <FileSpreadsheet size={15} color="#10b981" /> Excel Formulas
          </button>
          <button className="btn-primary btn-emerald" onClick={handleExportExcel} style={{ fontSize: '0.82rem' }}>
            <Download size={15} /> Export to Excel (.xlsx)
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px' }}>
        
        {/* Total Revenue */}
        <div className="glass-panel glass-panel-interactive" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Revenue</span>
            <div style={{ background: 'rgba(99, 102, 241, 0.15)', padding: '8px', borderRadius: '10px', color: '#818cf8' }}>
              <DollarSign size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '12px' }}>
            ${metrics.totalRevenue.toLocaleString()}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#34d399', marginTop: '6px' }}>
            <ArrowUpRight size={14} /> +18.4% YoY Growth
          </div>
        </div>

        {/* Net Profit */}
        <div className="glass-panel glass-panel-interactive" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Net Profit</span>
            <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '8px', borderRadius: '10px', color: '#34d399' }}>
              <TrendingUp size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '12px' }}>
            ${metrics.totalProfit.toLocaleString()}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#34d399', marginTop: '6px' }}>
            <ArrowUpRight size={14} /> {metrics.avgMargin}% Net Margin
          </div>
        </div>

        {/* Units Sold */}
        <div className="glass-panel glass-panel-interactive" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Units Sold</span>
            <div style={{ background: 'rgba(245, 158, 11, 0.15)', padding: '8px', borderRadius: '10px', color: '#fbbf24' }}>
              <ShoppingBag size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '12px' }}>
            {metrics.totalUnits.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '6px' }}>
            Avg Discount: {metrics.avgDiscount}%
          </div>
        </div>

        {/* Profit Margin % */}
        <div className="glass-panel glass-panel-interactive" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Profit Margin</span>
            <div style={{ background: 'rgba(139, 92, 246, 0.15)', padding: '8px', borderRadius: '10px', color: '#a78bfa' }}>
              <PieIcon size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '12px' }}>
            {metrics.avgMargin}%
          </div>
          <div style={{ fontSize: '0.78rem', color: '#34d399', marginTop: '6px' }}>
            Healthy Margin Tier
          </div>
        </div>

      </div>

      {/* Main Visualizations Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        
        {/* Revenue & Profit Quarterly Trend */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={18} color="#6366f1" /> Revenue & Profit Performance Trend (Power BI Visual)
          </h3>
          <div style={{ height: '320px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="quarter" stroke="#64748b" />
                <YAxis stroke="#64748b" tickFormatter={v => `$${v/1000}k`} />
                <Tooltip formatter={v => `$${v.toLocaleString()}`} contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }} />
                <Legend />
                <Area type="monotone" dataKey="revenue" name="Gross Revenue" stroke="#6366f1" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
                <Area type="monotone" dataKey="profit" name="Net Profit" stroke="#10b981" fillOpacity={1} fill="url(#colorProfit)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Revenue Share Pie Chart */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PieIcon size={18} color="#f59e0b" /> Revenue Share by Category
          </h3>
          <div style={{ height: '320px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={65} outerRadius={95} paddingAngle={4} dataKey="value">
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={v => `$${v.toLocaleString()}`} contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Regional Performance Bar Chart */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <DollarSign size={18} color="#34d399" /> Revenue & Profit Breakdown by Geographic Region
        </h3>
        <div style={{ height: '300px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regionalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="region" stroke="#64748b" />
              <YAxis stroke="#64748b" tickFormatter={v => `$${v/1000}k`} />
              <Tooltip formatter={v => `$${v.toLocaleString()}`} contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="revenue" name="Gross Revenue" fill="#6366f1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="profit" name="Net Profit" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Excel Formula Modal Drawer */}
      {showFormulaModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="glass-panel" style={{ width: '600px', maxWidth: '90%', padding: '28px', background: '#0f172a' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FileSpreadsheet color="#10b981" /> Advanced Excel Formulas & Auditing
              </h3>
              <button className="btn-secondary" onClick={() => setShowFormulaModal(false)} style={{ padding: '4px 10px' }}>✕</button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '420px', overflowY: 'auto', paddingRight: '6px' }}>
              {excelFormulas.map((item, idx) => (
                <div key={idx} style={{ padding: '14px', background: 'rgba(15, 23, 42, 0.8)', border: '1px solid var(--border-color)', borderRadius: '10px' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#818cf8' }}>{item.title}</div>
                  <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.85rem', background: '#020617', padding: '8px 12px', borderRadius: '6px', color: '#34d399', margin: '8px 0' }}>
                    {item.formula}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.description}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '20px', textAlign: 'right' }}>
              <button className="btn-primary" onClick={() => setShowFormulaModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
