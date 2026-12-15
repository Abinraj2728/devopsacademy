import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { useAuth } from './AuthContext';
import {
  Code,
  GitBranch,
  Cloud,
  BarChart3,
  Shield,
  Database,
  Award,
  Brain
} from 'lucide-react';

const certificateTemplates = [
  { id: 'python', title: 'Python Programming Certificate', description: 'Mastered Python fundamentals and applications', icon: Code, level: 'Beginner' },
  { id: 'javascript', title: 'JavaScript Mastery', description: 'Advanced JS concepts and modern frameworks', icon: GitBranch, level: 'Intermediate' },
  { id: 'react', title: 'React Developer Certificate', description: 'Build interactive UIs with React', icon: Cloud, level: 'Intermediate' },
  { id: 'nodejs', title: 'Node.js Backend Development', description: 'Server-side JavaScript with Express', icon: Database, level: 'Intermediate' },
  { id: 'docker', title: 'Docker Essentials', description: 'Containerize applications efficiently', icon: Shield, level: 'Beginner' },
  { id: 'aws', title: 'AWS Cloud Practitioner', description: 'Cloud infrastructure fundamentals', icon: Cloud, level: 'Intermediate' },
  { id: 'devops', title: 'DevOps Engineer Certification', description: 'CI/CD pipelines and automation', icon: GitBranch, level: 'Advanced' },
  { id: 'ml', title: 'Machine Learning Foundations', description: 'ML models and data science', icon: Brain, level: 'Advanced' },
];

export default function Certificates() {
  const { isLoggedIn, userProgress } = useAuth();
  const navigate = useNavigate();

  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    const earned = certificateTemplates.map(cert => ({
      ...cert,
      earned: !!userProgress[`cert-${cert.id}`],
      earnedDate: userProgress[`cert-${cert.id}-date`] || null
    }));
    setCertificates(earned);
  }, [isLoggedIn, userProgress, navigate]);

  const earnedCount = certificates.filter(c => c.earned).length;
  const earnedPercent = certificates.length > 0 ? Math.round((earnedCount / certificates.length) * 100) : 0;

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
            My Certificates
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
            {earnedCount} earned out of {certificates.length} available
          </p>
        </div>

        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '2rem',
          marginBottom: '2rem',
          boxShadow: 'var(--shadow-md)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--accent)' }}>{earnedPercent}%</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Completion</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                Progress: Earn {certificates.length - earnedCount} more certificates to reach 100%
              </div>
              <div style={{
                width: '100%',
                height: '8px',
                background: 'var(--border)',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${earnedPercent}%`,
                  height: '100%',
                  background: 'var(--accent)',
                  borderRadius: '4px'
                }} />
              </div>
            </div>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {certificates.map(cert => {
            const Icon = cert.icon;
            return (
              <div
                key={cert.id}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  cursor: cert.earned ? 'pointer' : 'not-allowed',
                  opacity: cert.earned ? 1 : 0.5,
                  transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                  boxShadow: 'var(--shadow-sm)'
                }}
                onClick={() => cert.earned && navigate(`/certificates/${cert.id}`)}
                onMouseOver={e => {
                  if (cert.earned) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                  }
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <Icon size={32} color={cert.earned ? 'var(--accent)' : 'var(--text-muted)'} />
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)', margin: '0 0 0.25rem 0' }}>
                      {cert.title}
                    </h3>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{cert.level} Level</div>
                  </div>
                </div>
                {cert.earned ? (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem',
                    background: 'rgba(34, 197, 94, 0.1)',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 500 }}>
                      Earned on {cert.earnedDate}
                    </span>
                  </div>
                ) : (
                  <div style={{
                    padding: '0.5rem',
                    background: 'rgba(244, 68, 68, 0.1)',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--danger)', fontWeight: 500 }}>
                      Not Earned Yet
                    </span>
                  </div>
                )}
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  {cert.description}
                </p>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}