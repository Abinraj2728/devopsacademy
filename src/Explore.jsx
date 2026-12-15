import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import {
  Code,
  GitBranch,
  Cloud,
  Bot,
  BarChart3,
  Shield,
  Globe,
  Database,
  Bug,
  Network,
  Smartphone,
  Cpu
} from 'lucide-react';

const courseCategories = [
  { id: 'software-engineering', name: 'Software Engineering', icon: Code, color: 'var(--accent)', description: 'Master clean code, testing, and system design' },
  { id: 'programming', name: 'Programming', icon: Cpu, color: 'var(--warning)', description: 'Learn Python, JavaScript, Java, C++ and more' },
  { id: 'devops', name: 'DevOps Engineering', icon: GitBranch, color: '#8b5cf6', description: 'CI/CD, Docker, Kubernetes, and automation' },
  { id: 'cloud', name: 'Cloud Computing', icon: Cloud, color: 'var(--success)', description: 'AWS, Azure, GCP, and serverless architectures' },
  { id: 'ai', name: 'Artificial Intelligence', icon: Bot, color: 'var(--danger)', description: 'Machine learning, neural networks, and AI applications' },
  { id: 'data-science', name: 'Data Science', icon: BarChart3, color: '#06b6d4', description: 'Python, R, SQL, and data analysis' },
  { id: 'cybersecurity', name: 'Cybersecurity', icon: Shield, color: '#dc2626', description: 'Security fundamentals, networking, and penetration testing' },
  { id: 'web-dev', name: 'Web Development', icon: Globe, color: '#ec4899', description: 'Frontend, backend, and full-stack development' },
  { id: 'databases', name: 'Database Management', icon: Database, color: '#14b8a6', description: 'SQL, NoSQL, and database design' },
  { id: 'testing', name: 'Software Testing', icon: Bug, color: '#f97316', description: 'QA, automation, and test frameworks' },
  { id: 'networking', name: 'Networking', icon: Network, color: '#0891b2', description: 'Networking, protocols, and infrastructure' },
  { id: 'mobile', name: 'Mobile Development', icon: Smartphone, color: '#a855f7', description: 'iOS, Android, and cross-platform apps' },
];

export default function Explore() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredCategories = courseCategories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
            Explore Courses
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
            Discover learning paths across 12 different domains
          </p>
        </div>

        <div style={{
          marginBottom: '2rem',
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            flex: '1 1 300px',
            minWidth: '250px'
          }}>
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '1rem',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none',
                backgroundColor: 'var(--bg-body)',
                color: 'var(--text-main)',
              }}
            />
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredCategories.map(category => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                onClick={() => navigate(`/course/${category.id}`)}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '1.75rem',
                  cursor: 'pointer',
                  transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                  height: '180px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Icon size={32} color={category.color} />
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
                    {category.name}
                  </h3>
                </div>
                <p style={{
                  fontSize: '0.875rem',
                  color: 'var(--text-muted)',
                  margin: 0,
                  lineHeight: '1.4'
                }}>
                  {category.description}
                </p>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}