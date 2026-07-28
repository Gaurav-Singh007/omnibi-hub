import React, { useState, useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { UserCheck, AlertTriangle, ShieldAlert, DollarSign, Clock, MapPin, Award, HeartHandshake, CheckCircle2, ChevronRight } from 'lucide-react';
import { calculateAttritionRisk, getDepartmentAttritionSummary } from '../../services/attritionModel';

export default function HrAttritionTab({ hrData }) {
  const [selectedDept, setSelectedDept] = useState('All');

  // Interactive Risk Predictor State
  const [empForm, setEmpForm] = useState({
    name: 'Alex Johnson',
    dept: 'Engineering',
    role: 'Senior Software Engineer',
    salary: 7500,
    overtime: 'Yes',
    distanceMiles: 22,
    workLifeBalance: 1,
    jobSat: 2,
    yearsSincePromotion: 3
  });

  const deptSummaries = useMemo(() => {
    return getDepartmentAttritionSummary(hrData);
  }, [hrData]);

  // Overall HR Attrition Stats
  const hrMetrics = useMemo(() => {
    const totalHeadcount = hrData.length;
    const totalAttrition = hrData.filter(e => e.attrition === 'Yes').length;
    const attritionRate = Math.round((totalAttrition / totalHeadcount) * 100);
    const overtimeAttritionRate = Math.round(
      (hrData.filter(e => e.attrition === 'Yes' && e.overtime === 'Yes').length / (hrData.filter(e => e.overtime === 'Yes').length || 1)) * 100
    );
    const avgSalary = Math.round(hrData.reduce((sum, e) => sum + e.salary, 0) / totalHeadcount);

    return { totalHeadcount, totalAttrition, attritionRate, overtimeAttritionRate, avgSalary };
  }, [hrData]);

  // Real-time Risk Prediction Calculation
  const predictedRisk = useMemo(() => {
    return calculateAttritionRisk(empForm);
  }, [empForm]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '24px' }}>
      
      {/* Top HR KPI Overview Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px' }}>
        
        <div className="glass-panel glass-panel-interactive" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Headcount</span>
            <div style={{ background: 'rgba(99, 102, 241, 0.15)', padding: '8px', borderRadius: '10px', color: '#818cf8' }}>
              <UserCheck size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '12px' }}>
            {hrMetrics.totalHeadcount} Staff
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '6px' }}>
            Active Workforce
          </div>
        </div>

        <div className="glass-panel glass-panel-interactive" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Overall Attrition Rate</span>
            <div style={{ background: 'rgba(244, 63, 94, 0.15)', padding: '8px', borderRadius: '10px', color: '#fb7185' }}>
              <ShieldAlert size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '12px' }} className="gradient-rose">
            {hrMetrics.attritionRate}%
          </div>
          <div style={{ fontSize: '0.78rem', color: '#fb7185', marginTop: '6px' }}>
            {hrMetrics.totalAttrition} Turnover Exit Events
          </div>
        </div>

        <div className="glass-panel glass-panel-interactive" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Overtime Turnover Rate</span>
            <div style={{ background: 'rgba(245, 158, 11, 0.15)', padding: '8px', borderRadius: '10px', color: '#fbbf24' }}>
              <Clock size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '12px' }}>
            {hrMetrics.overtimeAttritionRate}%
          </div>
          <div style={{ fontSize: '0.78rem', color: '#fbbf24', marginTop: '6px' }}>
            High Workload Risk Factor
          </div>
        </div>

        <div className="glass-panel glass-panel-interactive" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Avg Monthly Compensation</span>
            <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '8px', borderRadius: '10px', color: '#34d399' }}>
              <DollarSign size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '12px' }}>
            ${hrMetrics.avgSalary.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#34d399', marginTop: '6px' }}>
            Competitive Base Pay
          </div>
        </div>

      </div>

      {/* Main HR Analysis Layout Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* Department Attrition Rate Bar Chart */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldAlert color="#fb7185" size={18} /> Department Turnover Rate (%)
          </h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptSummaries}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="dept" stroke="#64748b" />
                <YAxis stroke="#64748b" tickFormatter={v => `${v}%`} />
                <Tooltip formatter={v => `${v}%`} contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }} />
                <Bar dataKey="attritionRate" name="Attrition Rate %" fill="#f43f5e" radius={[6, 6, 0, 0]} />
                <Bar dataKey="overtimeRate" name="Overtime Rate %" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Headcount & Salary Radar / Bar */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <DollarSign color="#34d399" size={18} /> Average Salary by Department ($)
          </h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptSummaries}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="dept" stroke="#64748b" />
                <YAxis stroke="#64748b" tickFormatter={v => `$${v/1000}k`} />
                <Tooltip formatter={v => `$${v.toLocaleString()}`} contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }} />
                <Bar dataKey="avgSalary" name="Avg Monthly Salary" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Interactive Employee Attrition Risk Predictor Sandbox */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <HeartHandshake color="#6366f1" size={22} /> Interactive Employee Turnover Risk Predictor & Retention Simulator
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Adjust employee parameters below to calculate instant Attrition Risk Score % and view customized staff retention action items.
            </p>
          </div>
          <span className="badge badge-indigo">Data-Driven ML Scoring</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          
          {/* Employee Inputs Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', background: 'rgba(15,23,42,0.6)', padding: '18px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Overtime Work Requirement:</label>
                <select className="select-control" style={{ width: '100%', marginTop: '4px' }} value={empForm.overtime} onChange={e => setEmpForm({ ...empForm, overtime: e.target.value })}>
                  <option value="Yes">Yes (Mandatory Overtime)</option>
                  <option value="No">No Overtime</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Monthly Salary ($):</label>
                <input className="input-control" type="number" style={{ width: '100%', marginTop: '4px' }} value={empForm.salary} onChange={e => setEmpForm({ ...empForm, salary: Number(e.target.value) })} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Work-Life Balance (1-4 Rating):</label>
                <select className="select-control" style={{ width: '100%', marginTop: '4px' }} value={empForm.workLifeBalance} onChange={e => setEmpForm({ ...empForm, workLifeBalance: Number(e.target.value) })}>
                  <option value="1">1 - Poor / Severe Burnout</option>
                  <option value="2">2 - Below Average</option>
                  <option value="3">3 - Good</option>
                  <option value="4">4 - Excellent</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Commute Distance (Miles):</label>
                <input className="input-control" type="number" style={{ width: '100%', marginTop: '4px' }} value={empForm.distanceMiles} onChange={e => setEmpForm({ ...empForm, distanceMiles: Number(e.target.value) })} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Years Since Last Promotion:</label>
                <input className="input-control" type="number" style={{ width: '100%', marginTop: '4px' }} value={empForm.yearsSincePromotion} onChange={e => setEmpForm({ ...empForm, yearsSincePromotion: Number(e.target.value) })} />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Job Satisfaction Rating (1-4):</label>
                <select className="select-control" style={{ width: '100%', marginTop: '4px' }} value={empForm.jobSat} onChange={e => setEmpForm({ ...empForm, jobSat: Number(e.target.value) })}>
                  <option value="1">1 - Very Low</option>
                  <option value="2">2 - Low</option>
                  <option value="3">3 - High</option>
                  <option value="4">4 - Very High</option>
                </select>
              </div>
            </div>
          </div>

          {/* Risk Score & Output Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'space-between' }}>
            
            {/* Risk Gauge Box */}
            <div style={{ padding: '20px', borderRadius: '14px', background: `rgba(15, 23, 42, 0.9)`, border: `2px solid ${predictedRisk.tierColor}`, textAlign: 'center' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
                Calculated Turnover Risk Score
              </div>
              <div style={{ fontSize: '2.8rem', fontWeight: 900, color: predictedRisk.tierColor, margin: '8px 0' }}>
                {predictedRisk.riskScore}%
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: predictedRisk.tierColor }}>
                {predictedRisk.riskTier}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '6px' }}>
                Estimated Replacement Cost: <strong style={{ color: '#ffffff' }}>${predictedRisk.replacementCost.toLocaleString()}</strong>
              </div>
            </div>

            {/* Risk Factors List */}
            <div style={{ background: 'rgba(15,23,42,0.6)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertTriangle size={15} color="#f59e0b" /> Primary Risk Drivers:
              </div>
              {predictedRisk.riskFactors.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {predictedRisk.riskFactors.map((rf, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', background: 'rgba(0,0,0,0.3)', padding: '6px 10px', borderRadius: '6px' }}>
                      <span style={{ color: '#e2e8f0' }}>{rf.factor}</span>
                      <span style={{ color: '#fb7185', fontWeight: 700 }}>{rf.impact}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ fontSize: '0.8rem', color: '#34d399' }}>No major risk factors detected. Staff retention probability is high.</div>
              )}
            </div>

            {/* Retention Mitigation Action Plan */}
            <div style={{ background: 'rgba(16, 185, 129, 0.08)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#34d399', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={15} /> Actionable Retention Strategy Blueprint:
              </div>
              <ul style={{ paddingLeft: '18px', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {predictedRisk.mitigationActions.map((act, idx) => (
                  <li key={idx}>{act}</li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
