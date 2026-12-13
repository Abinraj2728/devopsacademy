import { useNavigate, useParams } from 'react-router-dom';

export default function CertificatesPage() {
  const navigate = useNavigate();
  const { user } = useAuth ? useAuth() : { user: null };

  // Mock certificate data - in a real app, this would come from a backend
  const certificates = [
    { id: '1', course: 'Python Basics', date: '2026-01-15', status: 'verified' },
    { id: '2', course: 'JavaScript Fundamentals', date: '2026-02-20', status: 'verified' },
    { id: '3', course: 'Git Basics', date: '2026-03-10', status: 'verified' },
  ];

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', minHeight: '100vh', backgroundColor: 'var(--bg)' }}>
      <nav style={{ display: 'flex', alignItems: 'center', padding: '10px 20px', backgroundColor: 'var(--bg)', color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
        <h1 style={{ margin: 0, fontSize: '20px', color: 'var(--accent)' }} onClick={() => navigate('/')}>DevOps Academy</h1>
        <span style={{ marginLeft: '20px', fontSize: '14px' }}>Certificates</span>
      </nav>

      <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
        {user ? (
          <div style={{ textAlign: 'center', marginTop: '80px' }}>
            <h2 style={{ color: 'var(--accent)' }}>Your Certificates</h2>
            <p style={{ color: 'var(--text)', marginBottom: '30px' }}>Below are your earned certificates</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              {certificates.map(cert => (
                <div key={cert.id} style={{
                  background: 'var(--bg)', padding: '30px', borderRadius: '12px',
                  border: '1px solid var(--border)', textAlign: 'center', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}>
                  <div style={{ fontSize: '48px' }}>🎓</div>
                  <h3 style={{ margin: '0 0 10px 0', color: 'var(--accent)', fontSize: '20px' }}>{cert.course}</h3>
                  <p style={{ color: 'var(--text)', marginBottom: '10px', fontSize: '14px' }}>Earned: {cert.date}</p>
                  <p style={{ color: 'var(--accent-border)', fontWeight: 'bold', fontSize: '14px' }}>Status: Verified</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', marginTop: '80px' }}>
            <h2 style={{ color: 'var(--accent)' }}>Earn Certificates</h2>
            <p style={{ color: 'var(--text)', marginBottom: '30px' }}>Sign in to track your progress and earn certificates</p>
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
        )}
      </div>
    </div>
  );
}