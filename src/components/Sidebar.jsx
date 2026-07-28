import React from 'react';
import { TrendingUp, Users, UserCheck, Database, FileSpreadsheet, Code2, ChevronRight } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    {
      id: 'sales',
      label: 'Sales Performance',
      subtitle: 'Excel & Power BI Dashboard',
      icon: TrendingUp,
      badge: 'Excel/BI'
    },
    {
      id: 'customer',
      label: 'Customer Segmentation',
      subtitle: 'SQL Studio & Python RFM',
      icon: Users,
      badge: 'SQL/Python'
    },
    {
      id: 'hr',
      label: 'HR Attrition Analysis',
      subtitle: 'Staff Turnover Risk Engine',
      icon: UserCheck,
      badge: 'Predictive'
    },
    {
      id: 'data',
      label: 'Data Studio & Upload',
      subtitle: 'CSV Import & Raw Tables',
      icon: Database,
      badge: 'Management'
    }
  ];

  return (
    <aside style={{ width: '270px', background: 'rgba(10, 14, 23, 0.95)', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '24px 16px' }}>
      <div>
        <div style={{ padding: '0 12px 18px 12px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Analytics Modules
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'space-between',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: isActive ? '1px solid rgba(99, 102, 241, 0.5)' : '1px solid transparent',
                  background: isActive ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(59, 130, 246, 0.1))' : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ color: isActive ? '#818cf8' : 'var(--text-dim)' }}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: isActive ? 700 : 500, fontSize: '0.9rem' }}>{item.label}</div>
                    <div style={{ fontSize: '0.72rem', color: isActive ? '#a5b4fc' : 'var(--text-dim)', marginTop: '2px' }}>{item.subtitle}</div>
                  </div>
                </div>
                <ChevronRight size={14} style={{ opacity: isActive ? 1 : 0.4 }} />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tech Stack Summary Footer */}
      <div className="glass-panel" style={{ padding: '14px', borderRadius: '12px' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px' }}>
          Core Tech Integration
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          <span className="badge badge-emerald"><FileSpreadsheet size={10} /> Excel</span>
          <span className="badge badge-indigo"><Database size={10} /> SQL</span>
          <span className="badge badge-amber"><Code2 size={10} /> Python</span>
          <span className="badge badge-rose"><TrendingUp size={10} /> Power BI</span>
        </div>
      </div>
    </aside>
  );
}
