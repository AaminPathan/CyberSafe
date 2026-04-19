import React, { useState } from 'react';
import { Search, Key, Link2, CheckCircle, AlertTriangle } from 'lucide-react';

function Services() {
  const [password, setPassword] = useState('');
  const [url, setUrl] = useState('');

  const getPasswordStrength = () => {
    if (!password) return null;
    if (password.length > 12 && /[A-Z]/.test(password) && /[0-9]/.test(password)) return 'Strong';
    if (password.length > 8) return 'Moderate';
    return 'Weak';
  };

  const strength = getPasswordStrength();

  return (
    <div className="services-container flex-col gap-lg">
      <div>
        <h1 className="header-title" style={{ fontSize: '2rem' }}>Security Services</h1>
        <p className="text-muted">Quick access to our core security tools.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Key className="text-primary" size={24} color="var(--color-primary)" />
            <h2 style={{ fontSize: '1.25rem' }}>Password Checker</h2>
          </div>
          <p className="text-sm text-muted mb-md" style={{ marginBottom: '1rem' }}>Test the strength of your passwords locally. None of this data is sent to our servers.</p>
          
          <div className="input-group">
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" placeholder="Enter password to test..." />
          </div>

          {strength && (
            <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: strength === 'Strong' ? 'rgba(16, 185, 129, 0.1)' : strength === 'Moderate' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {strength === 'Strong' ? <CheckCircle size={18} color="var(--color-success)" /> : <AlertTriangle size={18} color={strength === 'Moderate' ? 'var(--color-warning)' : 'var(--color-danger)'} />}
              <span style={{ fontWeight: '500', color: strength === 'Strong' ? 'var(--color-success)' : strength === 'Moderate' ? 'var(--color-warning)' : 'var(--color-danger)' }}>
                Strength: {strength}
              </span>
            </div>
          )}
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Link2 className="text-primary" size={24} color="var(--color-primary)" />
            <h2 style={{ fontSize: '1.25rem' }}>Website Scan</h2>
          </div>
          <p className="text-sm text-muted mb-md" style={{ marginBottom: '1rem' }}>Enter a domain to check for SSL certificates, known vulnerabilities, and security headers.</p>
          
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} className="input-field" placeholder="https://example.com" style={{ flex: 1 }} />
            <button className="btn btn-primary" onClick={() => alert('Scanning ' + url)}>
               <Search size={18} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="card" style={{ marginTop: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Basic Security Tips</h2>
        <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--color-text-muted)' }}>
          <li>Enable Two-Factor Authentication (2FA) wherever possible.</li>
          <li>Use a Password Manager and avoid reusing passwords across sites.</li>
          <li>Keep your software, browsers, and operating systems up to date.</li>
          <li>Be cautious of phishing emails—always check the sender address carefully.</li>
        </ul>
      </div>
    </div>
  );
}

export default Services;
