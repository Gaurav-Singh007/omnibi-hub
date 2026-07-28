import React from 'react';
import { BarChart3, Database, RefreshCw, Sparkles, Layers, ShieldCheck } from 'lucide-react';

export default function Header({ activeTab, onResetData }) {
  const getTabTitle = () => {
    switch (activeTab) {
      case 'sales': return 'Sales Performance & Financial Intelligence';
      case 'customer': return 'Customer Segmentation (SQL & Python ML)';
      case 'hr': return 'HR Employee Attrition & Staff Retention';
      case 'data': return 'Database Studio & File Management';
      default: return 'Enterprise Business Intelligence';
    }
  };

  return (
    <header className="glass-panel" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none', padding: '16px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 50 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ background: 'linear-gradient(135deg, #6366f1, #3b82f6)', padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)' }}>
          <BarChart3 size={24} color="#ffffff" />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800 }} className="gradient-text">OmniBI Hub</h1>
            <span className="badge badge-emerald" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={12} /> Enterprise v2.4
            </span>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            {getTabTitle()}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <button className="btn-secondary" onClick={onResetData} style={{ fontSize: '0.82rem', padding: '7px 14px' }}>
          <RefreshCw size={14} /> Reset Datasets
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '20px', fontSize: '0.8rem', color: '#34d399' }}>
          <Sparkles size={14} /> SQL + Python ML Live
        </div>
      </div>
    </header>
  );
}
