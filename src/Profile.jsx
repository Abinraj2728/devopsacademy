import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { useAuth } from './AuthContext';
import { User, Mail, Calendar, Trophy, Award, Settings, LogOut as LogOutIcon } from 'lucide-react';

export default function Profile() {
  const { isLoggedIn, username, logout } = useAuth();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: '',
    email: '',
    joinDate: '',
    level: 1,
    totalXP: 0
  });

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    const savedUser = localStorage.getItem('devops_user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      const joinDate = new Date(userData.joinedAt || Date.now());
      setUser({
        name: username,
        email: userData.email || '',
        joinDate: joinDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        level: Math.floor((userData.totalXP || 0) / 500) + 1,
        totalXP: userData.totalXP || 0
      });
    }
  }, [isLoggedIn, username, navigate]);

  const handleEditProfile = () => {
    // Placeholder for profile editing
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
            Profile
          </h1>
        </div>

        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '2rem',
          marginBottom: '2rem',
          boxShadow: 'var(--shadow-md)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: 'var(--primary-gradient)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              fontWeight: 600,
              color: 'white',
            }}>{user.name?.[0]?.toUpperCase() || 'U'}</div>

            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-main)', margin: '0 0 0.5rem 0' }}>
                {user.name}
              </h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: '0 0 1rem 0' }}>
                {user.email}
              </p>
              <div style={{ display: 'flex', gap: '2rem' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Member since</div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-main)' }}>{user.joinDate}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Current Level</div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-main)' }}>Level {user.level}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total XP</div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-main)' }}>{user.totalXP}</div>
                </div>
              </div>
            </div>
          </div>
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
            boxShadow: 'var(--shadow-sm)'
          }}>
            <User size={32} color="var(--accent)" style={{ marginBottom: '0.5rem' }} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Username</div>
            <div style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)' }}>{user.name}</div>
          </div>
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <Mail size={32} color="var(--accent)" style={{ marginBottom: '0.5rem' }} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Email</div>
            <div style={{ fontSize: '1.125rem', fontWeight: 500, color: 'var(--text-main)' }}>
              {user.email || 'Not set'}
            </div>
          </div>
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <Calendar size={32} color="var(--accent)" style={{ marginBottom: '0.5rem' }} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Joined</div>
            <div style={{ fontSize: '1.125rem', fontWeight: 500, color: 'var(--text-main)' }}>{user.joinDate}</div>
          </div>
        </div>

        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '2rem'
        }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)', margin: '0 0 1rem 0' }}>
            Account Settings
          </h3>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={handleEditProfile}
              style={{
                padding: '0.75rem 1.5rem',
                background: 'var(--accent)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Settings size={16} />
              Edit Profile
            </button>
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              style={{
                padding: '0.75rem 1.5rem',
                background: 'none',
                color: 'var(--danger)',
                border: '1px solid var(--danger)',
                borderRadius: '8px',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <LogOutIcon size={16} />
              Sign Out
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}