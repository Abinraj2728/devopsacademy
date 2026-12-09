import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, useProgress } from './AuthContext';
import Navbar from './components/Navbar';

export default function Home() {
  const navigate = useNavigate();
  const { userProgress } = useProgress();
  const { username } = useAuth();

  const [xp, setXp] = useState(() => {
    try { return parseInt(localStorage.getItem('devops_xp') || '0'); } catch { return 0; }
  });
  const lessonsCompleted = userProgress ? Object.keys(userProgress).length : 0;
  const streak = lessonsCompleted > 0 ? lessonsCompleted : 0;

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h1 style={{ fontSize: '2.25rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
              Hi, {username || 'Student'} 👋
            </h1>
            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '1rem' }}>
              Keep your streak alive and pick up right where you left off.
            </p>
          </div>
          <button onClick={() => navigate('/')} style={{
            background: 'none',
            border: 'none',
            padding: 0,
            color: 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 500
          }}>
            Dashboard ▸
          </button>
        </div>

        {/* Stats Grid - Flexbox instead of CSS Grid */}
        <div style={{
          display: 'flex',
          gap: '1.5rem',
          margin: '2rem 0',
          flexWrap: 'wrap',
          justifyContent: 'space-between'
        }}>
          {/* Total XP Card */}
          <div style={{
            flex: '1 1 200px',
            minWidth: '200px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem', color: 'var(--accent)' }}>&nbsp;</div>
            <div style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-main)' }}>{xp}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Total XP</div>
          </div>

          {/* Day Streak Card */}
          <div style={{
            flex: '1 1 200px',
            minWidth: '200px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem', color: '#f59e0b' }}>&nbsp;</div>
            <div style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-main)' }}>{streak}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Day Streak</div>
          </div>

          {/* Lessons Completed Card */}
          <div style={{
            flex: '1 1 200px',
            minWidth: '200px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem', color: 'var(--success)' }}>&nbsp;</div>
            <div style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-main)' }}>{lessonsCompleted}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Lessons</div>
          </div>

          {/* Certification Card */}
          <div style={{
            flex: '1 1 200px',
            minWidth: '200px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            cursor: 'pointer'
          }} onClick={() => navigate('/certificates')}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem', color: 'var(--success)' }}>&nbsp;</div>
            <div style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-main)' }}>View</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Certificates</div>
          </div>
        </div>

        {/* Action Cards */}
        <div style={{
          display: 'flex',
          gap: '1.5rem',
          marginTop: '2rem',
          flexWrap: 'wrap',
          justifyContent: 'space-between'
        }}>
          <button style={{
            flex: '1 1 300px',
            padding: '1rem 1.5rem',
            backgroundColor: 'var(--accent)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '1rem',
            fontWeight: 500,
            cursor: 'pointer',
            textAlign: 'center',
            textDecoration: 'none',
            transition: 'background-color 0.2s'
          }} onMouseOver="this.style.backgroundColor='var(--accent-hover)'" onMouseOut="this.style.backgroundColor='var(--accent)'" onClick={() => navigate('/roadmap')}>
            Continue Learning
          </button>

          <button style={{
            flex: '1 1 300px',
            padding: '1rem 1.5rem',
            backgroundColor: 'transparent',
            color: 'var(--accent)',
            border: '1px solid var(--accent)',
            borderRadius: '10px',
            fontSize: '1rem',
            fontWeight: 500,
            cursor: 'pointer',
            textAlign: 'center',
            textDecoration: 'none',
            transition: 'background-color 0.2s'
          }} onMouseOver="this.style.backgroundColor='var(--accent-hover)'" onMouseOut="this.style.backgroundColor='transparent'" onClick={() => navigate('/roadmap')}>
            All Tutorials ►
          </button>
        </div>

        {/* Quick Nav / Featured */}
        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 500, color: 'var(--text-main)', marginBottom: '1.5rem' }}>Start Learning</h2>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'flex-start' }}>
            <button style={{
              padding: '0.75rem 1rem',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontSize: '0.875rem',
              color: 'var(--text-main)',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }} onMouseOver="this.style.backgroundColor='var(--accent)'" onMouseOut="this.style.backgroundColor='var(--bg-card)'" onClick={() => navigate('/roadmap')}>
              Roadmap
            </button>
            <button style={{
              padding: '0.75rem 1rem',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontSize: '0.875rem',
              color: 'var(--text-muted)',
              cursor: 'pointer'
            }}>Python</button>
            <button style={{
              padding: '0.75rem 1rem',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontSize: '0.875rem',
              color: 'var(--text-muted)',
              cursor: 'pointer'
            }}>JavaScript</button>
            <button style={{
              padding: '0.75rem 1rem',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontSize: '0.875rem',
              color: 'var(--text-muted)',
              cursor: 'pointer'
            }}>HTML/CSS</button>
          </div>
        </div>
      </main>
    </div>
  );
}
