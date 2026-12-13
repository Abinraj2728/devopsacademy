import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { lessonsData } from './lessons';

export default function Tutorials() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(['All']);
    Object.values(lessonsData).forEach(lesson => {
      if (lesson.category) cats.add(lesson.category);
    });
    return Array.from(cats);
  }, []);

  // Filter lessons based on search and category
  const filteredLessons = useMemo(() => {
    return Object.values(lessonsData).filter(lesson => {
      const matchesSearch =
        lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lesson.explanation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (lesson.language && lesson.language.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || lesson.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', minHeight: '100vh', backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      {/* Top Navbar */}
      <nav style={{ display: 'flex', alignItems: 'center', padding: '10px 20px', backgroundColor: 'var(--bg)', borderBottom: '1px solid var(--border)', gap: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '20px', color: '#38bdf8', cursor: 'pointer' }} onClick={() => navigate('/')}>DevOps Academy</h1>
        <div style={{ display: 'flex', gap: '15px', fontSize: '14px' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/roadmap')}>Roadmap</span>
          <span style={{ cursor: 'pointer', fontWeight: 'bold', color: '#38bdf8' }} onClick={() => navigate('/tutorials')}>Tutorials</span>
          <span style={{ cursor: 'pointer', color: '#94a3b8' }} onClick={() => navigate('/certificates')}>Certificates</span>
        </div>
      </nav>

      <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
        <h1 style={{ fontSize: '36px', color: 'var(--text-h)', marginBottom: '10px' }}>All Tutorials & Lessons</h1>
        <p style={{ color: 'var(--text)', marginBottom: '30px' }}>
          Explore our extensive catalog of interactive DevOps & Programming lessons.
        </p>

        {/* Search & Category Filter Controls */}
        <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search lessons by title, topic, or language..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              flex: '1 1 300px',
              padding: '12px 16px',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--bg)',
              color: 'var(--text)',
              fontSize: '16px'
            }}
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{
              padding: '12px 16px',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--bg)',
              color: 'var(--text)',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Results Info */}
        <div style={{ marginBottom: '20px', color: '#94a3b8', fontSize: '14px' }}>
          Showing {filteredLessons.length} lesson{filteredLessons.length !== 1 ? 's' : ''}
        </div>

        {/* Lessons Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {filteredLessons.map(lesson => (
            <div
              key={lesson.id}
              onClick={() => navigate(`/lesson/${lesson.id}`)}
              style={{
                backgroundColor: 'var(--bg)',
                padding: '20px',
                borderRadius: '12px',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                transition: 'transform 0.2s, border-color 0.2s',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '4px', backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', fontWeight: 'bold' }}>
                    {lesson.category || lesson.language}
                  </span>
                  <span style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase' }}>
                    {lesson.language}
                  </span>
                </div>
                <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', color: 'var(--text-h)' }}>
                  {lesson.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--text)', fontSize: '14px', lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {lesson.explanation}
                </p>
              </div>
              <div style={{ marginTop: '15px', paddingTop: '10px', borderTop: '1px solid var(--border)', color: '#38bdf8', fontSize: '14px', fontWeight: 'bold' }}>
                Start Lesson &rarr;
              </div>
            </div>
          ))}
        </div>

        {filteredLessons.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#94a3b8' }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}>🔍</div>
            <h3>No lessons found</h3>
            <p>Try adjusting your search query or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
