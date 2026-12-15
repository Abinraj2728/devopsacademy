import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { useAuth } from './AuthContext';
import { lessonsData } from './lessons';
import {
  Code,
  GitBranch,
  Cloud,
  BarChart3,
  Shield,
  Database
} from 'lucide-react';

const careerPaths = [
  { id: 'frontend', title: 'Frontend Developer', icon: Code, description: 'Build interactive user interfaces' },
  { id: 'backend', title: 'Backend Developer', icon: Database, description: 'Create server-side applications' },
  { id: 'fullstack', title: 'Full-Stack Developer', icon: Cloud, description: 'End-to-end web development' },
  { id: 'devops', title: 'DevOps Engineer', icon: GitBranch, description: 'CI/CD and infrastructure automation' },
  { id: 'datascience', title: 'Data Scientist', icon: BarChart3, description: 'Data analysis and machine learning' },
  { id: 'cloud', title: 'Cloud Architect', icon: Cloud, description: 'Design cloud infrastructure' },
];

export default function Dashboard() {
  const { isLoggedIn, userProgress } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    xp: 0,
    streak: 0,
    completedLessons: 0,
    certificates: 0
  });

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    const completed = Object.keys(userProgress).filter(k => k.startsWith('lesson-')).length;
    const xp = completed * 50;
    const certificates = Object.keys(userProgress).filter(k => k.startsWith('cert-')).length;

    const savedStreak = localStorage.getItem('devops_streak');
    const streak = savedStreak ? parseInt(savedStreak, 10) : 0;

    setStats({
      xp,
      streak,
      completedLessons: completed,
      certificates
    });
  }, [isLoggedIn, userProgress, navigate]);

  const handleCourseClick = (pathId) => {
    navigate(`/course/${pathId}`);
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
            Welcome Back
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
            Continue your learning journey
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-md)'
          }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>XP</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent)' }}>{stats.xp}</div>
          </div>
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-md)'
          }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Day Streak</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--success)' }}>{stats.streak} days</div>
          </div>
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-md)'
          }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Lessons</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent)' }}>{stats.completedLessons}</div>
          </div>
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-md)'
          }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Certificates</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--success)' }}>{stats.certificates}</div>
          </div>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
            Your Career Paths
          </h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Choose a path to start learning
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {careerPaths.map(path => {
            const Icon = path.icon;
            return (
              <div
                key={path.id}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  cursor: 'pointer',
                  transition: 'transform 0.15s ease, box-shadow 0.15s ease'
                }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                onClick={() => handleCourseClick(path.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Icon size={32} color={path.color || 'var(--accent)'} style={{ width: '32px', height: '32px' }} />
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
                    {path.title}
                  </h3>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  {path.description}
                </p>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}