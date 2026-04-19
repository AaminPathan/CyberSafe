import React, { useState } from 'react';
import { Lock, Mail, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard'); // simulate login
  };

  return (
    <div className="auth-container flex-center" style={{ minHeight: '60vh' }}>
      <div className="card auth-card" style={{ maxWidth: '420px', width: '100%', padding: '2.5rem' }}>
        <h2 className="header-title" style={{ fontSize: '1.75rem', textAlign: 'center' }}>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p className="header-subtitle" style={{ textAlign: 'center', marginBottom: '2rem' }}>{isLogin ? 'Enter your credentials to login.' : 'Sign up for a secure future.'}</p>
        
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <label className="input-label">Username</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--color-text-muted)' }} />
                <input type="text" className="input-field" placeholder="john_doe" style={{ paddingLeft: '2.5rem' }} required />
              </div>
            </div>
          )}
          <div className="input-group">
            <label className="input-label">Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--color-text-muted)' }} />
              <input type="email" className="input-field" placeholder="john@example.com" style={{ paddingLeft: '2.5rem' }} required />
            </div>
          </div>
          <div className="input-group">
            <label className="input-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--color-text-muted)' }} />
              <input type="password" className="input-field" placeholder="••••••••" style={{ paddingLeft: '2.5rem' }} required />
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.8rem' }}>
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-sm mt-lg" style={{ color: 'var(--color-text-muted)', textAlign: 'center', marginTop: '1.5rem' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => setIsLogin(!isLogin)} style={{ color: 'var(--color-primary)', fontWeight: '600' }}>
            {isLogin ? 'Sign up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Auth;
