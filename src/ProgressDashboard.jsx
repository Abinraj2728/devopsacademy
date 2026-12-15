import { useAuth, useProgress } from './AuthContext';
import Navbar from './components/Navbar';
import { Link } from 'react-router-dom';
import { lessonsData } from './lessons';

export default function ProgressDashboard() {
  const { userProgress, username } = useAuth();
  const { xp } = useAuth();

  const progressEntries = Object.entries(userProgress);
  const completedLessons = progressEntries.filter(([_, v]) => v?.completed).length;
  const recentActivity = progressEntries
    .sort((a, b) => b[1].timestamp - a[1].timestamp)
    .slice(0, 5);

  const totalLessons = Object.keys(lessonsData).length;
  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
            My Progress
          </h1>
          <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 0', fontSize: '1rem' }}>
            Track your learning journey and upcoming milestones
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '1.5rem',
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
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
            <div style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-main)' }}>{xp}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Total XP</div>
          </div>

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
            <div style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-main)' }}>{completedLessons}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Lessons Completed</div>
          </div>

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
            <div style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-main)' }}>{progressPercent}%</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Completion Rate</div>
          </div>
        </div>

        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '1.5rem',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '1rem' }}>
            Overall Progress
          </h2>
          <div style={{
            height: '12px',
            background: 'var(--border)',
            borderRadius: '9999px',
            overflow: 'hidden',
            marginBottom: '1rem'
          }}>
            <div style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: 'linear-gradient(90deg, var(--accent), #0284c7)',
            }}></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <span>Not Started</span>
            <span>Completed</span>
          </div>
        </div>

        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '1.5rem',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '1rem' }}>
            Recent Activity
          </h2>
          {recentActivity.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No recent activity. Start learning to see your progress!</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {recentActivity.map(([lessonId, data]) => (
                <li key={lessonId} style={{
                  padding: '0.75rem',
                  borderBottom: '1px solid var(--border)',
                  fontSize: '0.875rem'
                }}>
                  <span style={{ color: 'var(--text-main)' }}>{lessonId}</span>
                  <span style={{ float: 'right', color: 'var(--text-muted)' }}>
                    {new Date(data.timestamp).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link
            to="/certificates"
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: 'var(--accent)',
              color: 'white',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: 500
            }}
          >
            View Certificates
          </Link>
          <Link
            to="/roadmap"
            style={{
              padding: '0.75rem 1.5rem',
            border: '1px solid var(--accent)',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: 500,
              color: 'var(--accent)'
            }}
          >
            Continue Learning
          </Link>
        </div>
      </main>
    </div>
  );
}