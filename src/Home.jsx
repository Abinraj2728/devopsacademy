import { useNavigate, useEffect, useState } from 'react';

export default function Home() {
  const navigate = useNavigate();

  // Load progress from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('devops_progress');
    if (stored) {
      const progress = JSON.parse(stored);
      // Store individual values for easy access
      localStorage.setItem('devops_xp', String(progress.xp || 0));
      localStorage.setItem('devops_streak', String(progress.streak || 1));
      localStorage.setItem('devops_certificates', String(progress.certificates || 0));
    }
  }, []);

  const xp = parseInt(localStorage.getItem('devops_xp') || '0');
  const streak = parseInt(localStorage.getItem('devops_streak') || '1');
  const certificates = parseInt(localStorage.getItem('devops_certificates') || '0');

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', minHeight: '100vh', backgroundColor: 'var(--bg)', color: 'var(--text)' }}>

      {/* 1. TOP NAVIGATION BAR */}
      <nav style={{ display: 'flex', alignItems: 'center', padding: '10px 20px', backgroundColor: 'var(--bg)', borderBottom: '1px solid var(--border)', gap: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '20px', color: '#38bdf8', cursor: 'pointer' }} onClick={() => navigate('/')}>DevOps Academy</h1>
        <div style={{ display: 'flex', gap: '15px', fontSize: '14px' }}>
          <span style={{ cursor: 'pointer', fontWeight: 'bold' }} onClick={() => navigate('/roadmap')}>Roadmap</span>
          <span style={{ cursor: 'pointer', fontWeight: 'bold', color: '#38bdf8' }} onClick={() => navigate('/tutorials')}>Tutorials</span>
          <span style={{ cursor: 'pointer', color: '#94a3b8' }}>Exercises</span>
          <span style={{ cursor: 'pointer', color: '#94a3b8' }} onClick={() => navigate('/certificates')}>Certificates</span>
        </div>
      </nav>

      {/* 2. DASHBOARD CONTENT */}
      <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '48px', margin: 0, color: 'var(--text-h)' }}>Hi! {xp > 0 ? 'Welcome Back' : 'Get Started'} 👋</h1>
        </div>
        <p style={{ fontSize: '20px', color: 'var(--text)', marginBottom: '40px' }}>
          {xp > 0 && 'Keep your streak alive and pick up right where you left off.'}
        </p>

        <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
          <button onClick={() => navigate('/roadmap')} style={{ padding: '12px 24px', backgroundColor: 'var(--accent)', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>
            Continue Learning
          </button>
          <button onClick={() => navigate('/roadmap')} style={{ padding: '12px 24px', backgroundColor: 'transparent', color: 'var(--accent)', border: '1px solid var(--accent)', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>
            All Tutorials &gt;
          </button>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
          {[
            { label: 'Total XP', value: xp, icon: '⚡' },
            { label: 'Day Streak', value: streak, icon: '🔥' },
            { label: 'Weekly League', value: certificates >= 3 ? 'Joined' : 'Join', icon: '🏆' },
            { label: 'Certificates', value: certificates, icon: '📜' }
          ].map((stat, i) => (
            <div key={i} style={{ backgroundColor: 'var(--bg)', padding: '20px', borderRadius: '12px', textAlign: 'center', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>{stat.icon}</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--accent)' }}>{stat.value}</div>
              <div style={{ fontSize: '14px', color: 'var(--text)', marginTop: '5px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Action Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {[
            { title: 'Spaces', desc: 'Build & host', icon: '💻' },
            { title: 'Challenges', desc: 'Test your skills', icon: '🎯' },
            { title: 'Certificates', desc: 'Get certified', icon: '🎓' }
          ].map((card, i) => (
            <div key={i} style={{ backgroundColor: 'var(--bg)', padding: '25px', borderRadius: '12px', border: '1px solid var(--border)', cursor: 'pointer' }}>
              <div style={{ fontSize: '32px', marginBottom: '15px' }}>{card.icon}</div>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '18px', color: 'var(--text-h)' }}>{card.title}</h3>
              <p style={{ margin: 0, color: 'var(--text)', fontSize: '14px' }}>{card.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}