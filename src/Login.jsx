import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !name) return;
    // Simple validation - just store the user
    localStorage.setItem('devops_user_email', email);
    localStorage.setItem('devops_user_name', name);
    navigate('/');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div style={{
        maxWidth: '400px',
        margin: '80px auto',
        background: 'white',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h2 style={{ marginBottom: '20px', color: '#1e293b' }}>Welcome to DevOps Academy</h2>
        <p style={{ marginBottom: '30px', color: '#64748b' }}>Sign in to track your progress</p>

        <div style={{ marginBottom: '20px' }}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            style={{
              width: '100%', padding: '12px', marginBottom: '10px',
              border: '1px solid #cbd5e0', borderRadius: '8px', border: 'none'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            style={{
              width: '100%', padding: '12px', marginBottom: '10px',
              border: '1px solid #cbd5e0', borderRadius: '8px', border: 'none'
            }}
          />
        </div>

        <button
          onClick={handleLogin}
          style={{
            width: '100%', padding: '12px', backgroundColor: '#04AA6D',
            color: 'white', border: 'none', borderRadius: '6px',
            fontSize: '16px', fontWeight: 'bold', cursor: 'pointer'
          }}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}