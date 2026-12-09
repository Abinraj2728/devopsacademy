import { useCallback } from 'react';
import ReactFlow, { Background, Controls } from 'reactflow';
import { useNavigate } from 'react-router-dom';
import 'reactflow/dist/style.css';

// 2. All course nodes with lessons - full W3Schools breadth
const initialNodes = [
  { id: '1', position: { x: 100, y: 50 }, data: { label: 'Python', lessonId: 'python-basics' } },
  { id: '2', position: { x: 300, y: 50 }, data: { label: 'JavaScript', lessonId: 'javascript-basics' } },
  { id: '3', position: { x: 500, y: 50 }, data: { label: 'HTML', lessonId: 'html-basics' } },
  { id: '4', position: { x: 700, y: 50 }, data: { label: 'CSS', lessonId: 'css-basics' } },
  { id: '5', position: { x: 100, y: 200 }, data: { label: 'Python Advanced', lessonId: 'python-oop' } },
  { id: '6', position: { x: 300, y: 200 }, data: { label: 'JS Functions', lessonId: 'javascript-functions' } },
  { id: '7', position: { x: 500, y: 200 }, data: { label: 'HTML Forms', lessonId: 'html-forms' } },
  { id: '8', position: { x: 700, y: 200 }, data: { label: 'CSS Layout', lessonId: 'css-flex' } },
  { id: '9', position: { x: 100, y: 350 }, data: { label: 'Java', lessonId: 'java-basics' } },
  { id: '10', position: { x: 300, y: 350 }, data: { label: 'Git Basics', lessonId: 'git-basics' } },
  { id: '11', position: { x: 500, y: 350 }, data: { label: 'SQL', lessonId: 'sql-basics' } },
  { id: '12', position: { x: 700, y: 350 }, data: { label: 'Linux', lessonId: 'linux-basics' } },
  { id: '13', position: { x: 300, y: 500 }, data: { label: 'Docker', lessonId: 'docker-intro' } },
  { id: '14', position: { x: 500, y: 500 }, data: { label: 'Kubernetes', lessonId: 'k8s-intro' } },
];

// 2. Course edges connecting modules
const initialEdges = [
  // Python path
  { id: 'e1-5', source: '1', target: '5', type: 'smoothstep', animated: true, color: '#38bdf8' },
  { id: 'e5-9', source: '5', target: '9', type: 'smoothstep', animated: true, color: '#38bdf8' },
  // JavaScript path
  { id: 'e2-6', source: '2', target: '6', type: 'smoothstep', animated: true, color: '#f59e0b' },
  { id: 'e6-13', source: '6', target: '13', type: 'smoothstep', animated: true, color: '#f59e0b' },
  // HTML path
  { id: 'e3-7', source: '3', target: '7', type: 'smoothstep', animated: true, color: '#e9c866' },
  { id: 'e7-13', source: '7', target: '13', type: 'smoothstep', animated: true, color: '#e9c866' },
  // CSS path
  { id: 'e4-8', source: '4', target: '8', type: 'smoothstep', animated: true, color: '#a78bfa' },
  { id: 'e8-14', source: '8', target: '14', type: 'smoothstep', animated: true, color: '#a78bfa' },
  // Cross-connections
  { id: 'e1-2', source: '1', target: '2', type: 'smoothstep', animated: true, color: '#64748b' },
  { id: 'e1-3', source: '1', target: '3', type: 'smoothstep', animated: true, color: '#64748b' },
  { id: 'e1-4', source: '1', target: '4', type: 'smoothstep', animated: true, color: '#64748b' },
  { id: 'e2-10', source: '2', target: '10', type: 'smoothstep', animated: true, color: '#64748b' },
  { id: 'e3-11', source: '3', target: '11', type: 'smoothstep', animated: true, color: '#64748b' },
  { id: 'e4-11', source: '4', target: '11', type: 'smoothstep', animated: true, color: '#64748b' },
  { id: 'e5-10', source: '5', target: '10', type: 'smoothstep', animated: true, color: '#64748b' },
  { id: 'e9-12', source: '9', target: '12', type: 'smoothstep', animated: true, color: '#64748b' },
  { id: 'e10-13', source: '10', target: '13', type: 'smoothstep', animated: true, color: '#64748b' },
  { id: 'e11-14', source: '11', target: '14', type: 'smoothstep', animated: true, color: '#64748b' },
];

export default function DevOpsRoadmap() {
  const navigate = useNavigate();

  const onNodeClick = useCallback((event, node) => {
    const label = node.data.label.replace(/[^\w\s]/gi, '').trim().toLowerCase();
    navigate(`/course/${label}`);
  }, [navigate]);

  return (
    <div style={{ width: '100vw', height: '100vh', background: 'var(--bg-body)', position: 'relative' }}>
      {/* TOP HEADER */}
      <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10, backgroundColor: 'var(--bg-card)', padding: '1.5rem 2rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: '1px solid var(--border)' }}>
        <button onClick={() => navigate('/')} style={{ marginBottom: '1rem', padding: '0.5rem 1rem', background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--border)', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.875rem' }}>
          ← Dashboard
        </button>
        <h1 style={{ fontSize: '1.5rem', margin: '0.5rem 0 0 0', color: 'var(--text-main)' }}>DevOps Learning Path</h1>
        <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Select a module to start learning.</p>
      </div>

      {/* THE MAP */}
      <ReactFlow
        nodes={initialNodes}
        edges={initialEdges}
        onNodeClick={onNodeClick}
        fitView
        defaultEdgeOptions={{ type: 'smoothstep' }}
        style={{ height: 'calc(100vh - 80px)' }}
      >
        <Background color="#e2e8f0" gap={20} size={1} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}
