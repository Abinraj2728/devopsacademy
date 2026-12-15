import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { lessonsData } from './lessons';
import {
  Code,
  Database,
  Cloud,
  Server,
  BarChart3,
  Layers
} from 'lucide-react';

const careerPaths = [
  { id: 'frontend-dev', name: 'Frontend Developer', icon: Code, description: 'Interactive web interfaces', courses: ['html', 'css', 'javascript', 'react'] },
  { id: 'backend-dev', name: 'Backend Developer', icon: Database, description: 'Server-side applications', courses: ['python', 'java', 'sql', 'docker'] },
  { id: 'fullstack-dev', name: 'Full-Stack Developer', icon: Cloud, description: 'End-to-end development', courses: ['html', 'css', 'javascript', 'python', 'sql'] },
  { id: 'devops-engineer', name: 'DevOps Engineer', icon: Layers, description: 'CI/CD and infrastructure', courses: ['git', 'linux', 'docker', 'kubernetes', 'aws'] },
  { id: 'data-scientist', name: 'Data Scientist', icon: BarChart3, description: 'Data analysis and ML', courses: ['python', 'sql', 'aws', 'machine-learning'] },
  { id: 'cloud-architect', name: 'Cloud Architect', icon: Server, description: 'Cloud infrastructure design', courses: ['aws', 'azure', 'gcp', 'kubernetes'] },
];

export default function Courses() {
  const [activeTab, setActiveTab] = useState('all');
  const navigate = useNavigate();

  const languageCount = {};
  Object.values(lessonsData).forEach(l => {
    languageCount[l.language] = (languageCount[l.language] || 0) + 1;
  });

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
            Courses
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
            Choose from {Object.keys(languageCount).length} programming languages and tools
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => setActiveTab('all')}
            style={{
              padding: '0.75rem 1.5rem',
              background: activeTab === 'all' ? 'var(--accent)' : 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              color: activeTab === 'all' ? 'white' : 'var(--text-main)',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            All Courses
          </button>
          <button
            onClick={() => setActiveTab('paths')}
            style={{
              padding: '0.75rem 1.5rem',
              background: activeTab === 'paths' ? 'var(--accent)' : 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              color: activeTab === 'paths' ? 'white' : 'var(--text-main)',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            Career Paths
          </button>
        </div>

        {activeTab === 'all' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            {Object.entries(languageCount).map(([lang, count]) => (
              <div
                key={lang}
                onClick={() => navigate(`/course/${lang}`)}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'transform 0.15s ease',
                  boxShadow: 'var(--shadow-sm)',
                }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = 'scale(1.03)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📚</div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)', margin: '0.5rem 0' }}>
                  {lang.toUpperCase()}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>
                  {count} lessons
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'paths' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            {careerPaths.map(path => {
              const Icon = path.icon;
              return (
                <div
                  key={path.id}
                  onClick={() => navigate('/roadmap')}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    padding: '1.75rem',
                    cursor: 'pointer',
                    transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <Icon size={32} color="var(--accent)" style={{ width: '32px', height: '32px' }} />
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
                      {path.name}
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: '0 0 1rem 0' }}>
                    {path.description}
                  </p>
                  <button
                    onClick={() => navigate('/roadmap')}
                    style={{
                      padding: '0.5rem 1rem',
                      background: 'var(--accent)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                    }}
                  >
                    View Path
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}