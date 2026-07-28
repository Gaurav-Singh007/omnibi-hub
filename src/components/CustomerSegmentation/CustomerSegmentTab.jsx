import React, { useState, useMemo } from 'react';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, CartesianGrid, Legend, BarChart, Bar } from 'recharts';
import { Database, Terminal, Play, Code2, Users, Sparkles, Target, Zap, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { executeSqlQuery } from '../../services/sqlEngine';
import { runPythonRfmClustering } from '../../services/pythonAnalytics';

export default function CustomerSegmentTab({ customerData, salesData, hrData }) {
  const [subTab, setSubTab] = useState('python'); // 'python' or 'sql'

  // SQL Query State
  const [sqlQuery, setSqlQuery] = useState(`SELECT region, segment, COUNT(*) AS customer_count, SUM(monetary) AS total_revenue, AVG(recency) AS avg_days_since_last_order FROM customers GROUP BY region, segment ORDER BY total_revenue DESC`);
  const [queryResult, setQueryResult] = useState(null);

  // Python RFM Cluster State
  const [nClusters, setNClusters] = useState(4);
  const [isExecutingPython, setIsExecutingPython] = useState(false);

  const tables = useMemo(() => ({
    customers: customerData,
    sales: salesData,
    hr_employees: hrData
  }), [customerData, salesData, hrData]);

  // Run initial SQL Query
  const handleRunSql = () => {
    const res = executeSqlQuery(sqlQuery, tables);
    setQueryResult(res);
  };

  // Run Python K-Means ML Engine
  const clusterResults = useMemo(() => {
    return runPythonRfmClustering(customerData, nClusters);
  }, [customerData, nClusters]);

  const handleExecutePython = () => {
    setIsExecutingPython(true);
    setTimeout(() => {
      setIsExecutingPython(false);
    }, 400);
  };

  // Prepare Scatterplot data for RFM
  const scatterData = useMemo(() => {
    return clusterResults.processedData.map(item => ({
      x: item.recency,
      y: item.monetary,
      z: item.frequency,
      name: item.name,
      segment: item.segmentLabel,
      fill: item.clusterColor
    }));
  }, [clusterResults]);

  const presetQueries = [
    { label: "Top Customer Revenue by Region", sql: `SELECT region, segment, COUNT(*) AS customer_count, SUM(monetary) AS total_revenue, AVG(recency) AS avg_days_since_last_order FROM customers GROUP BY region, segment ORDER BY total_revenue DESC` },
    { label: "High Spend At-Risk Customers", sql: `SELECT name, region, recency, monetary, segment FROM customers WHERE recency > 90 AND monetary > 80000 ORDER BY monetary DESC` },
    { label: "High Margin Sales Transactions", sql: `SELECT id, product, region, revenue, profit, salesRep FROM sales WHERE profit > 100000 ORDER BY profit DESC` }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '24px' }}>
      
      {/* Module Navigation Sub-Header */}
      <div className="glass-panel" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => setSubTab('python')}
            className={subTab === 'python' ? "btn-primary" : "btn-secondary"}
            style={{ fontSize: '0.88rem' }}
          >
            <Code2 size={16} /> Python RFM & K-Means Clustering
          </button>
          <button
            onClick={() => setSubTab('sql')}
            className={subTab === 'sql' ? "btn-primary" : "btn-secondary"}
            style={{ fontSize: '0.88rem' }}
          >
            <Database size={16} /> Interactive SQL Query Studio
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <Sparkles size={14} color="#f59e0b" /> Machine Learning Engine Active
        </div>
      </div>

      {subTab === 'python' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Top Control & Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' }}>
            
            {/* Python Execution Control Card */}
            <div className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Code2 color="#f59e0b" size={18} /> Python ML Configuration
                </h3>
                <span className="badge badge-amber">Pyodide Engine</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                    Number of K-Means Clusters (K): <strong>{nClusters}</strong>
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="6"
                    value={nClusters}
                    onChange={e => setNClusters(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--primary-amber)' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div style={{ background: 'rgba(15,23,42,0.8)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Silhouette Score</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#34d399', marginTop: '2px' }}>
                      {clusterResults.silhouetteScore}
                    </div>
                  </div>

                  <div style={{ background: 'rgba(15,23,42,0.8)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Cluster Inertia</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#818cf8', marginTop: '2px' }}>
                      {clusterResults.inertia}
                    </div>
                  </div>
                </div>

                <button
                  className="btn-primary"
                  onClick={handleExecutePython}
                  disabled={isExecutingPython}
                  style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', justifyContent: 'center', marginTop: '6px' }}
                >
                  <Play size={16} /> {isExecutingPython ? 'Fitting K-Means Model...' : 'Execute Python Script'}
                </button>
              </div>
            </div>

            {/* Python Script Viewer */}
            <div className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Terminal size={16} color="#818cf8" /> Python Scikit-Learn Script Playground
                </h3>
                <span style={{ fontSize: '0.75rem', color: '#34d399', fontFamily: 'var(--font-code)' }}>rfm_segmentation.py</span>
              </div>
              <textarea
                className="code-editor"
                readOnly
                rows={9}
                value={clusterResults.pythonScript}
              />
            </div>

          </div>

          {/* Cluster Visualization Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
            
            {/* RFM 2D Scatterplot Matrix */}
            <div className="glass-panel" style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users color="#818cf8" size={18} /> RFM K-Means Cluster Matrix (Recency vs. Spend $)
              </h3>
              <div style={{ height: '320px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis type="number" dataKey="x" name="Recency (Days)" unit=" days" stroke="#64748b" />
                    <YAxis type="number" dataKey="y" name="Monetary Spend" unit="$" stroke="#64748b" tickFormatter={v => `$${v/1000}k`} />
                    <ZAxis type="number" dataKey="z" range={[100, 400]} name="Frequency" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }} />
                    <Scatter name="Customer Clusters" data={scatterData} fill="#8884d8" />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Segment Summaries List */}
            <div className="glass-panel" style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Layers color="#10b981" size={18} /> Cluster Profiles
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '310px', overflowY: 'auto', paddingRight: '4px' }}>
                {clusterResults.clusterSummaries.map((grp, idx) => (
                  <div key={idx} style={{ padding: '12px', background: 'rgba(15, 23, 42, 0.8)', borderLeft: `4px solid ${grp.color}`, borderRadius: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.9rem', color: grp.color }}>{grp.name}</span>
                      <span className="badge badge-indigo">{grp.count} Buyers</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                      <div>Avg Recency: <strong style={{ color: '#e2e8f0' }}>{grp.avgRecency}d</strong></div>
                      <div>Avg Orders: <strong style={{ color: '#e2e8f0' }}>{grp.avgFrequency}</strong></div>
                      <div>Avg Spend: <strong style={{ color: '#34d399' }}>${grp.avgMonetary.toLocaleString()}</strong></div>
                      <div>Total Spend: <strong style={{ color: '#818cf8' }}>${(grp.totalSpend/1000).toFixed(0)}k</strong></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* AI Targeted Marketing Playbook */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Target color="#ec4899" size={18} /> AI-Recommended Targeted Marketing Strategies
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
              <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', fontWeight: 700, marginBottom: '6px' }}>
                  <CheckCircle2 size={16} /> Champions Campaign
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Enroll in VIP early access programs, private beta previews, and dedicated executive account management. Zero discounts required.
                </p>
              </div>

              <div style={{ padding: '16px', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.2)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24', fontWeight: 700, marginBottom: '6px' }}>
                  <AlertTriangle size={16} /> At-Risk Winback Program
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Trigger automated 15% renewal incentive coupons, schedule quarterly business reviews (QBR), and offer free implementation consultation.
                </p>
              </div>

              <div style={{ padding: '16px', background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#818cf8', fontWeight: 700, marginBottom: '6px' }}>
                  <Zap size={16} /> Promising / New Growth
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Send targeted product onboarding email sequences, offer cross-sell product bundles, and invite to user community webinars.
                </p>
              </div>
            </div>
          </div>

        </div>
      )}

      {subTab === 'sql' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* SQL Editor Card */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Terminal color="#6366f1" size={18} /> Interactive SQL Query Sandbox
              </h3>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>Templates:</span>
                {presetQueries.map((pq, i) => (
                  <button
                    key={i}
                    className="btn-secondary"
                    style={{ fontSize: '0.75rem', padding: '4px 10px' }}
                    onClick={() => { setSqlQuery(pq.sql); setQueryResult(null); }}
                  >
                    {pq.label}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              className="code-editor"
              rows={5}
              value={sqlQuery}
              onChange={e => setSqlQuery(e.target.value)}
              placeholder="Write SQL query here... e.g. SELECT * FROM customers WHERE segment = 'Champions'"
            />

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '14px' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
                Available Tables: <code style={{ color: '#818cf8' }}>customers</code>, <code style={{ color: '#34d399' }}>sales</code>, <code style={{ color: '#fbbf24' }}>hr_employees</code>
              </div>
              <button className="btn-primary" onClick={handleRunSql}>
                <Play size={16} /> Execute Query (Ctrl+Enter)
              </button>
            </div>
          </div>

          {/* SQL Results Grid */}
          {queryResult && (
            <div className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Database size={18} color="#10b981" /> Query Results
                </h3>
                {queryResult.success ? (
                  <span className="badge badge-emerald">{queryResult.rowCount} Rows Returned</span>
                ) : (
                  <span className="badge badge-rose">Query Error</span>
                )}
              </div>

              {queryResult.success ? (
                <div className="table-container" style={{ maxHeight: '350px', overflowY: 'auto' }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        {queryResult.columns.map((col, i) => (
                          <th key={i}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {queryResult.data.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {queryResult.columns.map((col, cIdx) => (
                            <td key={cIdx}>
                              {typeof row[col] === 'number' ? row[col].toLocaleString() : String(row[col] ?? '')}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div style={{ padding: '16px', background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.3)', borderRadius: '10px', color: '#fb7185', fontFamily: 'var(--font-code)', fontSize: '0.88rem' }}>
                  {queryResult.error}
                </div>
              )}
            </div>
          )}

        </div>
      )}

    </div>
  );
}
