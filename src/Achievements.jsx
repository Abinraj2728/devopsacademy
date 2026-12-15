import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { useAuth } from './AuthContext';
import { lessonsData } from './lessons';

const achievements = [
  { id: 'first-steps', title: 'First Steps', description: 'Complete your first lesson', icon: '👣', xp: 10, type: 'milestone' },
  { id: 'coder', title: 'Coder', description: 'Complete 10 lessons', icon: '💻', xp: 50, type: 'milestone' },
  { id: 'scholar', title: 'Scholar', description: 'Complete 50 lessons', icon: '🎓', xp: 100, type: 'milestone' },
  { id: 'master', title: 'Master', description: 'Complete 100 lessons', icon: '🏆', xp: 200, type: 'milestone' },
  { id: 'html-pro', title: 'HTML Pro', description: 'Complete all HTML lessons', icon: '🇭🇷', xp: 100, type: 'track' },
  { id: 'css-wizard', title: 'CSS Wizard', description: 'Complete all CSS lessons', icon: '🎨', xp: 100, type: 'track' },
  { id: 'js-expert', title: 'JS Expert', description: 'Complete all JavaScript lessons', icon: '🟨', xp: 100, type: 'track' },
  { id: 'python-dev', title: 'Python Developer', description: 'Complete all Python lessons', icon: '🐍', xp: 150, type: 'track' },
  { id: 'java-dev', title: 'Java Developer', description: 'Complete all Java lessons', icon: '☕', xp: 150, type: 'track' },
  { id: 'project-complete', title: 'Project Complete', description: 'Complete your first project', icon: '🚀', xp: 150, type: 'project' },
  { id: 'docker-master', title: 'Docker Master', description: 'Complete all DevOps lessons', icon: '🐳', xp: 200, type: 'track' },
];

export default function Achievements() {
  const navigate = useNavigate();
  const { userProgress, certificates, xp } = useAuth();

  const completedCount = Object.values(userProgress).filter(v => v?.completed).length;

  const getEarnedAchievements = useCallback(() => {
    const earned = [];
    const progressEntries = Object.entries(userProgress);

    achievements.forEach(achievement => {
      let earnedByProgress = false;

      if (achievement.type === 'milestone') {
        if (achievement.id === 'first-steps' && completedCount >= 1) earnedByProgress = true;
        if (achievement.id === 'coder' && completedCount >= 10) earnedByProgress = true;
        if (achievement.id === 'scholar' && completedCount >= 50) earnedByProgress = true;
        if (achievement.id === 'master' && completedCount >= 100) earnedByProgress = true;
      }

      if (achievement.type === 'track') {
        let trackLessons = [];
        if (achievement.id === 'html-pro') trackLessons = Object.values(lessonsData).filter(l => l.language === 'html');
        if (achievement.id === 'css-wizard') trackLessons = Object.values(lessonsData).filter(l => l.language === 'css');
        if (achievement.id === 'js-expert') trackLessons = Object.values(lessonsData).filter(l => l.language === 'javascript');
        if (achievement.id === 'python-dev') trackLessons = Object.values(lessonsData).filter(l => l.language === 'python');
        if (achievement.id === 'java-dev') trackLessons = Object.values(lessonsData).filter(l => l.language === 'java');
        if (achievement.id === 'docker-master') trackLessons = Object.values(lessonsData).filter(l => ['python', 'linux', 'javascript'].includes(l.language));

        const completedTrackLessons = trackLessons.filter(l => userProgress[l.id]?.completed);
        if (completedTrackLessons.length === trackLessons.length && trackLessons.length > 0) {
          earnedByProgress = true;
        }
      }

      if (earnedByProgress) {
        earned.push({ ...achievement, earnedBy: 'progress' });
      }
    });

    return earned;
  }, [userProgress, completedCount]);

  const earnedAchievements = getEarnedAchievements();
  const earnedIds = new Set(earnedAchievements.map(a => a.id));

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
            My Achievements
          </h1>
          <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 0', fontSize: '1rem' }}>
            XP: {xp} | Earned: {earnedAchievements.length} | Lessons: {completedCount}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          {achievements.map((achievement) => {
            const earned = earnedIds.has(achievement.id);
            return (
              <div
                key={achievement.id}
                onClick={() => earned && navigate('/certificates')}
                style={{
                  backgroundColor: earned ? 'rgba(34, 197, 94, 0.1)' : 'var(--bg-card)',
                  border: `2px solid ${earned ? 'var(--success)' : 'var(--border)'}`,
                  borderRadius: '12px',
                  padding: '1.5rem',
                  textAlign: 'center',
                  cursor: earned ? 'pointer' : 'not-allowed',
                  opacity: earned ? 1 : 0.6,
                  boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{earned ? achievement.icon : '🔒'}</div>
                <h3 style={{
                  margin: 0,
                  fontSize: '1rem',
                  fontWeight: 500,
                  color: earned ? 'var(--text-main)' : 'var(--text-muted)'
                }}>
                  {achievement.title}
                </h3>
                <p style={{
                  margin: '0.25rem 0 0.5rem',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)'
                }}>
                  {achievement.description}
                </p>
                <span style={{
                  padding: '0.25rem 0.75rem',
                  backgroundColor: earned ? 'var(--success)' : 'var(--border)',
                  color: earned ? 'white' : 'var(--text-muted)',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: 600
                }}>
                  {achievement.xp} XP
                </span>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}