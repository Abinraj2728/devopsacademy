import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { lessonsData } from './lessons';

const tracks = [
  { id: 'frontend', title: 'Frontend Developer', icon: '🌐', color: '#3b82f6', description: 'Master HTML, CSS, and JavaScript to build modern web applications.' },
  { id: 'backend', title: 'Backend Developer', icon: '⚙️', color: '#10b981', description: 'Build server-side applications, databases, and APIs with Python, JavaScript, and SQL.' },
  { id: 'devops', title: 'DevOps Engineer', icon: '🚀', color: '#8b5cf6', description: 'Learn containers, CI/CD, Kubernetes, and cloud infrastructure.' },
  { id: 'fullstack', title: 'Fullstack Developer', icon: '💻', color: '#f59e0b', description: 'Combine frontend and backend skills to build complete web applications.' },
  { id: 'data', title: 'Data Science', icon: '📊', color: '#ec4899', description: 'Analyze data, build ML models, and create data visualizations with Python.' },
];

export default function Tracks() {
  const navigate = useNavigate();
  const [selectedTrack, setSelectedTrack] = useState(null);

  const getTrackLessons = useCallback((trackId) => {
    return Object.values(lessonsData).filter(l => {
      if (trackId === 'frontend') return ['html', 'css', 'javascript'].includes(l.language);
      if (trackId === 'backend') return ['python', 'javascript', 'sql'].includes(l.language);
      if (trackId === 'devops') return ['python', 'linux', 'javascript'].includes(l.language);
      if (trackId === 'fullstack') return true;
      if (trackId === 'data') return ['python', 'sql'].includes(l.language);
      return false;
    });
  }, []);

  const startTrack = (trackId) => {
    const lessons = getTrackLessons(trackId);
    const firstLesson = lessons[0];
    if (firstLesson) {
      navigate(`/course/${trackId}`);
    }
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
            Learning Tracks
          </h1>
          <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 0', fontSize: '1rem' }}>
            Choose your specialization and build real projects.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {tracks.map((track) => (
            <div key={track.id} style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '1.5rem',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '2rem' }}>{track.icon}</span>
                <h2 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-main)' }}>{track.title}</h2>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem', lineHeight: 1.5 }}>
                {track.description}
              </p>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem'
              }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  {getTrackLessons(track.id).length} lessons
                </span>
                <button
                  onClick={() => startTrack(track.id)}
                  style={{
                    backgroundColor: track.color,
                    color: 'white',
                    border: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '6px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontSize: '0.875rem'
                  }}
                >
                  Start ►
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}