import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext';

export default function Login() {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const { isLoggedIn, login } = useAuth();
  const navigate = useNavigate();

  if (isLoggedIn) {
    navigate('/', { replace: true });
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isGuest) {
        await login(formData.name.trim() || 'Guest');
        navigate('/');
      } else {
        if (!formData.email || !password) {
          setError('Please enter email and password');
          return;
        }
        await login(formData.email, password);
        navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  const handleFocus = (e) => {
    e.target.style.borderColor = 'var(--accent)';
  };

  const handleBlur = (e) => {
    e.target.style.borderColor = 'var(--border)';
  };

  const buttonStyle = {
    padding: '1rem',
    backgroundColor: 'var(--accent)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.backgroundColor = 'var(--accent-hover)';
    e.currentTarget.style.transform = 'translateY(-2px)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.backgroundColor = 'var(--accent)';
    e.currentTarget.style.transform = 'translateY(0)';
  };

  const handleGuestLogin = () => {
    setIsGuest(true);
    setFormData({ name: 'Guest', email: '' });
    setPassword('');
    setError('');
  };

  const handleEmailLogin = () => {
    setIsGuest(false);
    setFormData({ name: '', email: '' });
    setPassword('');
    setError('');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-body)',
      padding: '2rem'
    }}>
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        padding: '2.5rem 3.5rem',
        width: '100%',
        maxWidth: '400px',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
            Welcome Back
          </h1>
          <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 0 0' }}>
            Sign in to continue your learning journey
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <button
            onClick={handleEmailLogin}
            style={{
              flex: 1,
              padding: '0.75rem',
              backgroundColor: isGuest ? 'var(--bg-primary)' : 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              color: 'var(--text-main)',
              cursor: 'pointer',
              fontWeight: isGuest ? 500 : 600,
            }}
          >
            Email
          </button>
          <button
            onClick={handleGuestLogin}
            style={{
              flex: 1,
              padding: '0.75rem',
              backgroundColor: isGuest ? 'var(--accent)' : 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              color: isGuest ? 'white' : 'var(--text-main)',
              cursor: 'pointer',
              fontWeight: isGuest ? 600 : 500,
            }}
          >
            Guest
          </button>
        </div>

        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.5)',
            color: '#ef4444',
            padding: '0.75rem',
            borderRadius: '6px',
            marginBottom: '1rem',
            fontSize: '0.875rem',
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!isGuest && (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', color: 'var(--text-main)' }}>Name (optional)</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Display name"
                  style={{
                    padding: '0.875rem',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', color: 'var(--text-main)' }}>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  style={{
                    padding: '0.875rem',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'border-color 0.2s',
                  }}
                  required
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', color: 'var(--text-main)' }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter password"
                    style={{
                      padding: '0.875rem',
                      paddingRight: '2.5rem',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.2s',
                      width: '100%',
                    }}
                    required
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                    }}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>

                <div style={{ textAlign: 'right', marginTop: '-0.5rem' }}>
                  <Link to="/reset-password" style={{
                    color: 'var(--accent)',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                  }}>
                    Forgot Password?
                  </Link>
                </div>
              </div>
            </>
          )}

          {isGuest && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.875rem', color: 'var(--text-main)' }}>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your name"
                style={{
                  padding: '0.875rem',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                }}
                required
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
            </div>
          )}

          <button
            type="submit"
            style={buttonStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {isGuest ? 'Continue as Guest' : 'Sign In'}
          </button>
        </form>

        {!isGuest && (
          <div style={{
            marginTop: '1.5rem',
            textAlign: 'center',
            fontSize: '0.875rem',
            color: 'var(--text-muted)'
          }}>
            <span>Don't have an account? </span>
            <Link to="/register" style={{
              color: 'var(--accent)',
              textDecoration: 'none',
              fontWeight: 500,
            }}>
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}