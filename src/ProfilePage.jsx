import { useNavigate, useParams } from 'react-router-dom';

export default function ProfilePage() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', minHeight: '100vh', backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      <nav style={{ display: 'flex', alignItems: 'center', padding: '10px 20px', backgroundColor: 'var(--bg)', color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
        <h1 style={{ margin: 0, fontSize: '20px', color: 'var(--accent)' }} onClick={() => navigate('/')}>DevOps Academy</h1>
        <span style={{ marginLeft: '20px', fontSize: '14px' }}>Profile</span>
      </nav>

      <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px' }}>
        {/* Show user info or login prompt */}
        {navigator.onLine ? (
          <div style={{ textAlign: 'center', marginTop: '80px' }}>
            <h2 style={{ color: 'var(--accent)' }}>Welcome!</h2>
            <p style={{ color: 'var(--text)', marginBottom: '40px' }}>
              Track your progress, earn XP, and collect certificates.
            </p>
            <button
              onClick={() => navigate('/login')}
              style={{
                padding: '12px 24px', backgroundColor: 'var(--accent)', color: 'white',
                border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer'
              }}
            >
              Sign In
            </button>
          </div>
        ) : (
          <div style={{ textAlign: 'center', marginTop: '80px' }}>
            <h2 style={{ color: 'var(--accent)' }}>Welcome Back!</h2>
            <p style={{ color: 'var(--text)', marginBottom: '40px' }}>
              You're logged in as an Academy member.
            </p>
            <button
              onClick={() => navigate('/logout')}
              style={{
                padding: '12px 24px', backgroundColor: 'var(--accent-border)', color: 'white',
                border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer'
              }}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}