import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { lessonsData } from './lessons';
import { useProgress } from './AuthContext';
import Navbar from './components/Navbar';

export default function CourseLayout() {
  const navigate = useNavigate();
  const { language } = useParams(); // e.g., 'python'
  const { userProgress, updateProgress } = useProgress();
  const [activeLesson, setActiveLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState(
    userProgress ? new Set(Object.keys(userProgress).filter(k => userProgress[k])) : new Set()
  );

  // Filter lessons by language
  const courseLessons = Object.values(lessonsData).filter(l => l.language === language);

  // Mark a lesson as completed (user-specific progress)
  const markLessonCompleted = (lessonId) => {
    setCompletedLessons(prev => {
      const next = new Set(prev);
      next.add(lessonId);
      return next;
    });
    // Save to user-specific localStorage
    updateProgress(lessonId, true);
    // Also save course-specific localStorage as backup
    try {
      localStorage.setItem(`course_${language}_completed`, JSON.stringify(Array.from(next)));
    } catch (e) {}
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          padding: '1rem 2rem',
          backgroundColor: 'var(--bg-card)',
          borderBottom: '1px solid var(--border)',
          marginBottom: '2rem'
        }}>
          <h1 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--accent)', cursor: 'pointer' }} onClick={() => navigate('/')}>DevOps Academy</h1>
          <span style={{ marginLeft: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>{language.toUpperCase()} Tutorial</span>
        </nav>

        <div style={{ display: 'flex', gap: '2rem' }}>
          {/* LEFT SIDEBAR */}
          <div style={{
            flex: '0 0 240px',
            backgroundColor: 'var(--bg-card)',
            borderRight: '1px solid var(--border)',
            height: 'calc(100vh - 50px)',
            overflowY: 'auto',
            padding: '1.5rem 0'
          }}>
            <h3 style={{ padding: '0 1rem', fontSize: '0.875rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '1rem' }}>
              {language} Tutorial
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {courseLessons.length > 0 ? courseLessons.map(lesson => (
                <li
                  key={lesson.id}
                  onClick={() => {
                    setActiveLesson(lesson);
                    markLessonCompleted(lesson.id);
                  }}
                  style={{
                    padding: '0.75rem 1rem',
                    cursor: 'pointer',
                    backgroundColor: completedLessons.has(lesson.id) ? 'rgba(34, 197, 94, 0.1)' : 'transparent',
                    borderLeft: completedLessons.has(lesson.id) ? '3px solid var(--success)' : '3px solid transparent',
                    fontSize: '0.875rem',
                    color: completedLessons.has(lesson.id) ? 'var(--text-main)' : 'var(--text-muted)',
                    marginBottom: '4px',
                    borderRadius: '4px'
                  }}>
                    {lesson.title}
                  </li>
              )) : <li style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>No lessons yet.</li>}
            </ul>
          </div>

          {/* MAIN CONTENT AREA */}
          <div style={{
            flex: 1,
            padding: '2rem',
            height: 'calc(100vh - 50px)',
            overflowY: 'auto'
          }}>
            {activeLesson ? (
              <div>
                <h1 style={{ fontSize: '2rem', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
                  {activeLesson.title}
                </h1>
                <div style={{
                  backgroundColor: 'rgba(34, 197, 94, 0.1)',
                  border: '1px solid var(--success)',
                  borderRadius: '8px',
                  padding: '1.5rem',
                  marginBottom: '2rem'
                }}>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-main)', lineHeight: '1.5' }}>
                    {activeLesson.explanation}
                  </p>
                </div>

                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Interactive Exercise</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  Ready to try it yourself? Click below to open the live code editor.
                </p>

                <button
                  onClick={() => navigate(`/lesson/${activeLesson.id}`)}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    backgroundColor: 'var(--accent)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '1rem',
                    fontWeight: 500,
                    cursor: 'pointer'
                  }} onMouseOver="this.style.backgroundColor='var(--accent-hover)'" onMouseOut="this.style.backgroundColor='var(--accent)'" >
                  Start Coding Exercise ►
                </button>
              </div>
            ) : (
              <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-muted)' }}>
                <h2>Select a lesson from the sidebar to begin.</h2>
                <p style={{ margin: '1rem 0 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Use the sidebar to navigate through {language} tutorials
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
