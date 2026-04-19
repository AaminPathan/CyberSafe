import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Search, Activity, ArrowRight } from 'lucide-react';

function Home() {
  return (
    <div className="home-container flex-col gap-xl">
      <section className="hero-section text-center" style={{ padding: '4rem 0' }}>
        <div className="hero-badge badge badge-success">Platform Prototype</div>
        <h1 className="header-title" style={{ fontSize: '3.5rem', marginTop: '1.5rem', letterSpacing: '-0.02em' }}>Stay Safe Online</h1>
        <p className="header-subtitle" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
          Welcome to your all-in-one Cyber Security Services platform. Protect your students and business effortlessly.
        </p>
        <div className="hero-actions flex-center gap-md">
          <Link to="/auth" className="btn btn-primary" style={{ padding: '0.8rem 1.8rem', fontSize: '1.1rem' }}>Sign Up Free</Link>
          <Link to="/auth" className="btn btn-outline" style={{ padding: '0.8rem 1.8rem', fontSize: '1.1rem' }}>Login</Link>
        </div>
      </section>

      <section className="features-section" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="card feature-card">
          <ShieldCheck className="feature-icon mb-sm" size={36} color="var(--color-primary)" style={{ marginBottom: '1rem' }} />
          <h3>Password Check</h3>
          <p className="text-muted text-sm mt-sm" style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem', minHeight: '3rem' }}>
            Ensure your passwords are strong and haven't been compromised.
          </p>
          <Link to="/services" className="btn-link mt-md flex-center" style={{ color: 'var(--color-primary)', fontWeight: '600', marginTop: '1.5rem', justifyContent: 'flex-start', gap: '0.5rem' }}>
            Try it now <ArrowRight size={16}/>
          </Link>
        </div>
        <div className="card feature-card">
          <Search className="feature-icon mb-sm" size={36} color="var(--color-primary)" style={{ marginBottom: '1rem' }} />
          <h3>Website Scan</h3>
          <p className="text-muted text-sm mt-sm" style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem', minHeight: '3rem' }}>
            Quickly scan any domain for known vulnerabilities and issues.
          </p>
          <Link to="/services" className="btn-link mt-md flex-center" style={{ color: 'var(--color-primary)', fontWeight: '600', marginTop: '1.5rem', justifyContent: 'flex-start', gap: '0.5rem' }}>
            Try it now <ArrowRight size={16}/>
          </Link>
        </div>
        <div className="card feature-card">
          <Activity className="feature-icon mb-sm" size={36} color="var(--color-primary)" style={{ marginBottom: '1rem' }} />
          <h3>Security Training</h3>
          <p className="text-muted text-sm mt-sm" style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem', minHeight: '3rem' }}>
            Book expert-led sessions to level up your team's security.
          </p>
          <Link to="/book" className="btn-link mt-md flex-center" style={{ color: 'var(--color-primary)', fontWeight: '600', marginTop: '1.5rem', justifyContent: 'flex-start', gap: '0.5rem' }}>
            Book a session <ArrowRight size={16}/>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
