import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { useAuth } from './AuthContext';
import {
  Palette,
  FileText,
  Brain,
  BarChart3,
  Server,
  Package,
  Shield,
  Database
} from 'lucide-react';

const projects = [
  { id: 'portfolio', title: 'Personal Portfolio', description: 'Build a responsive portfolio website showcasing your work', category: 'Web Development', difficulty: 'Beginner', duration: '8 hours', icon: Palette, iconColor: '#D99A9A' },
  { id: 'blog', title: 'Full-Stack Blog', description: 'Create a blog with authentication, CRUD operations, and deployment', category: 'Web Development', difficulty: 'Intermediate', duration: '15 hours', icon: FileText, iconColor: '#D99A9A' },
  { id: 'docker-app', title: 'Dockerize an Application', description: 'Containerize a web app with Docker and deploy to the cloud', category: 'DevOps', difficulty: 'Intermediate', duration: '10 hours', icon: Database, iconColor: '#D99A9A' },
  { id: 'ml-model', title: 'Machine Learning Model', description: 'Build and deploy a predictive ML model using Python', category: 'AI', difficulty: 'Advanced', duration: '20 hours', icon: Brain, iconColor: '#D99A9A' },
  { id: 'data-viz', title: 'Data Visualization Dashboard', description: 'Create interactive dashboards with D3.js or Chart.js', category: 'Data Science', difficulty: 'Intermediate', duration: '12 hours', icon: BarChart3, iconColor: '#D99A9A' },
  { id: 'api-server', title: 'REST API Server', description: 'Build a secure REST API with user authentication and rate limiting', category: 'Backend', difficulty: 'Intermediate', duration: '14 hours', icon: Server, iconColor: '#D99A9A' },
  { id: 'k8s-deploy', title: 'Kubernetes Cluster', description: 'Deploy a microservices architecture on Kubernetes', category: 'DevOps', difficulty: 'Advanced', duration: '25 hours', icon: Package, iconColor: '#D99A9A' },
  { id: 'security-audit', title: 'Security Audit Tool', description: 'Build a tool to scan and report application vulnerabilities', category: 'Cybersecurity', difficulty: 'Advanced', duration: '30 hours', icon: Shield, iconColor: '#D99A9A' },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const { userProgress } = useAuth();
  const navigate = useNavigate();

  const filteredProjects = projects.filter(p =>
    filter === 'all' || p.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
            Projects
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
            Apply your skills to real-world projects
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '0.75rem',
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          {['all', 'web development', 'devops', 'ai', 'data science', 'backend', 'cybersecurity'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '0.75rem 1.25rem',
                background: filter === cat ? 'var(--accent)' : 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                color: filter === cat ? 'white' : 'var(--text-main)',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              {cat === 'all' ? 'All Projects' : cat.split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')}
            </button>
          ))}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredProjects.map(project => {
            const Icon = project.icon;
            const completed = userProgress[`project-${project.id}`] === true;
            return (
              <div
                key={project.id}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '2rem',
                  cursor: 'pointer',
                  transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                  opacity: completed ? 0.7 : 1,
                  boxShadow: 'var(--shadow-sm)'
                }}
                onMouseOver={(e) => { if (!completed) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; } }}
                onMouseOut={(e) => { if (!completed) { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; } }}
                onClick={() => navigate(`/projects/${project.id}`)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Icon size={32} color={project.iconColor || 'var(--accent)'} />
                  <div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                      {project.category} · {project.difficulty}
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
                      {project.title}
                    </h3>
                  </div>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '1rem' }}>
                  {project.description}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>⏱ {project.duration}</div>
                  {completed && (
                    <div style={{
                      background: 'rgba(34, 197, 94, 0.1)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      color: 'var(--success)',
                      fontWeight: 500,
                    }}>
                      Completed
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}