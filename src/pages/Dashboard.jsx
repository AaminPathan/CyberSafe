import React from 'react';
import { ShieldAlert, CheckCircle, Activity, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <div className="dashboard-container flex-col gap-lg">
      <div className="flex-between">
        <div>
          <h1 className="header-title" style={{ fontSize: '2rem' }}>Dashboard</h1>
          <p className="text-muted">Welcome back. Here is your security overview.</p>
        </div>
        <button className="btn btn-outline" style={{ padding: '0.5rem', borderRadius: '50%' }}>
          <Bell size={20} />
        </button>
      </div>

      <div className="status-banner card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: 'var(--color-base)', borderLeft: '4px solid var(--color-success)' }}>
        <CheckCircle color="var(--color-success)" size={32} />
        <div>
          <h3 style={{ margin: 0 }}>System Secure</h3>
          <p className="text-muted text-sm" style={{ margin: 0 }}>No active threats detected in the last 7 days.</p>
        </div>
      </div>

      <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        <div className="card">
          <div className="flex-between mb-sm">
            <h4 className="text-muted">Passwords</h4>
            <ShieldAlert size={20} color="var(--color-warning)" />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: '700' }}>2</p>
          <p className="text-sm text-muted">Weak passwords detected</p>
          <Link to="/services" className="btn-link text-sm" style={{ color: 'var(--color-primary)', marginTop: '0.5rem', display: 'inline-block' }}>Review now</Link>
        </div>
        <div className="card">
          <div className="flex-between mb-sm">
            <h4 className="text-muted">Website Scans</h4>
            <Activity size={20} color="var(--color-success)" />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: '700' }}>14</p>
          <p className="text-sm text-muted">Clean scans this month</p>
          <Link to="/reports" className="btn-link text-sm" style={{ color: 'var(--color-primary)', marginTop: '0.5rem', display: 'inline-block' }}>View reports</Link>
        </div>
        <div className="card">
          <div className="flex-between mb-sm">
            <h4 className="text-muted">Active Training</h4>
            <CheckCircle size={20} color="var(--color-primary)" />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: '700' }}>1</p>
          <p className="text-sm text-muted">Session booked for Friday</p>
          <Link to="/book" className="btn-link text-sm" style={{ color: 'var(--color-primary)', marginTop: '0.5rem', display: 'inline-block' }}>Manage booking</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
