import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, RefreshCw, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(to right, #38bdf8, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Defeat Vendor Lock-in.
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Experience a truly agnostic data platform. Process your big data across AWS, Azure, and GCP seamlessly. Shift workloads with zero downtime.
        </p>
        <Link to="/dashboard" style={{ textDecoration: 'none' }}>
          <button className="button" style={{ margin: '0 auto', padding: '15px 30px', fontSize: '1.1rem', background: 'rgba(56, 189, 248, 0.2)', borderColor: '#38bdf8' }}>
            Enter Console <Zap size={20} />
          </button>
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="glass-panel">
          <ShieldAlert size={40} color="#f87171" style={{ marginBottom: '1rem' }} />
          <h3>The Problem: Vendor Lock-in</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', lineHeight: '1.6' }}>
            When your architecture tightly couples with proprietary cloud services (like AWS DynamoDB or GCP BigQuery), migrating data becomes impossibly expensive and complex. You lose negotiating power.
          </p>
        </div>
        
        <div className="glass-panel">
          <RefreshCw size={40} color="#34d399" style={{ marginBottom: '1rem' }} />
          <h3>The Solution: Multi-Cloud Agility</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', lineHeight: '1.6' }}>
            By abstracting storage and processing logic, our platform allows you to migrate datasets and switch execution context dynamically depending on cost-efficiency and regional latency.
          </p>
        </div>
      </div>
    </div>
  );
}
