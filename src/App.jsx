import { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Home from './Home';
import DevOpsRoadmap from './DevOpsRoadmap';
import LessonEngine from './LessonEngine';
import CourseLayout from './CourseLayout';
import { lessonsData } from './lessons';
import Login from './Login';
import ProfilePage from './ProfilePage';
import CertificatesPage from './CertificatesPage';
import Tutorials from './Tutorials';
import { AuthProvider, useAuth } from './AuthContext';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('devops_theme');
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('devops_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/roadmap" element={<DevOpsRoadmap />} />
          <Route path="/course/:language" element={<CourseLayout />} />
          <Route path="/lesson/:id" element={<LessonEngine lessonsData={lessonsData} />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/tutorials" element={<Tutorials />} />
        </Routes>

        {/* Dark Mode Toggle - fixed position, always visible */}
        <style>{`
          .dark-mode-toggle {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 100;
            width: 48px;
            height: 48px;
            border: none;
            background: transparent;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .dark-mode-toggle svg {
            width: 24px;
            height: 24px;
            fill: currentColor;
            transition: transform 0.3s ease;
          }
          .dark-mode-toggle.sun svg {
            transform: rotate(180deg);
          }
        `}</style>

        <button
          className="dark-mode-toggle"
          onClick={toggleDarkMode}
          aria-label="Toggle dark mode"
        >
          <svg
            viewBox="0 0 24 24"
            fill={darkMode ? 'none' : 'currentColor'}
            stroke={darkMode ? 'currentColor' : 'none'}
          >
            {darkMode ? (
              <path d="M12 3v1m0 16v1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            ) : (
              <path d="M12 3v1m0 16v1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            )}
          </svg>
        </button>
      </HashRouter>
    </AuthProvider>
  );
}