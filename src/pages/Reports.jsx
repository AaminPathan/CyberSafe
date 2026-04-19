import React from 'react';
import { BarChart3, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

function Reports() {
  return (
    <div className="reports-container flex-col gap-lg">
      <div className="flex-between">
        <h1 className="header-title" style={{ fontSize: '2rem' }}>Security Reports</h1>
        <button className="btn btn-outline flex-center" style={{ gap: '0.5rem' }}>
          <BarChart3 size={18} /> Export PDF
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', alignItems: 'stretch' }}>
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem' }}>Monthly Scan Activity</h3>
          <div style={{ height: '200px', width: '100%', backgroundColor: 'var(--color-base)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '1.5rem', paddingBottom: '0' }}>
            {/* Simple CSS bars for prototype graph */}
            {[40, 70, 45, 90, 60, 85].map((height, i) => (
              <div key={i} style={{ width: '12%', height: `${height}%`, backgroundColor: i === 3 ? 'var(--color-primary)' : 'var(--color-secondary)', borderTopLeftRadius: '4px', borderTopRightRadius: '4px' }}></div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', color: 'var(--color-text-muted)', fontSize: '0.8rem', padding: '0 1rem' }}>
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
          </div>
        </div>

        <div className="flex-col gap-md">
          <div className="card" style={{ padding: '1.25rem' }}>
            <div className="flex-between">
              <div>
                <p className="text-muted text-sm">Security Score</p>
                <h2 style={{ fontSize: '2rem', color: 'var(--color-success)' }}>92/100</h2>
              </div>
              <TrendingUp size={32} color="var(--color-success)" style={{ opacity: 0.5 }} />
            </div>
          </div>
          
          <div className="card" style={{ padding: '1.25rem', flex: 1 }}>
            <h4 style={{ marginBottom: '1rem' }}>Recent Alerts</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', padding: 0 }}>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <AlertCircle size={16} color="var(--color-warning)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span>Outdated plugin found on main domain (2 days ago)</span>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={16} color="var(--color-success)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span>Resolved: API key rotation completed (5 days ago)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
