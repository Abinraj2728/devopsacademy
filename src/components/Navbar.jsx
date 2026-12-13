import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      padding: '1rem 2rem',
      backgroundColor: 'var(--bg-card)',
      borderBottom: '1px solid var(--border)',
      justifyContent: 'space-between'
    }}>
      <h1 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--accent)', cursor: 'pointer' }} onClick={() => navigate('/')}>DevOps Academy</h1>
      <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        <span style={{ cursor: 'pointer', fontWeight: 'bold', color: 'var(--text-main)' }} onClick={() => navigate('/roadmap')}>Roadmap</span>
        <span style={{ cursor: 'pointer' }}>Tutorials</span>
        <span style={{ cursor: 'pointer' }}>Exercises</span>
      </div>
    </nav>
  );
}
