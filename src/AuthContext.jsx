import { createContext, useContext, useState, useEffect } from 'react';

// Auth context default values
const AuthContextDefault = {
  isLoggedIn: false,
  username: '',
  userProgress: {},
  login: () => {},
  logout: () => {},
  updateProgress: () => {},
};

const AuthContext = createContext(AuthContextDefault);

export default AuthContext;

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [userProgress, setUserProgress] = useState({});
  const [storageKey, setStorageKey] = useState('');

  // Initialize with persisted data on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('devops_user');
    const savedProgress = localStorage.getItem('devops_progress');

    if (savedUser) {
      const user = JSON.parse(savedUser);
      setUsername(user.username || '');
      setIsLoggedIn(true);
      setUserProgress(user.progress || {});
    }

    if (savedProgress) {
      setUserProgress(JSON.parse(savedProgress));
    }
  }, []);

  const login = (name) => {
    setUsername(name);
    setIsLoggedIn(true);
    localStorage.setItem('devops_user', JSON.stringify({ username: name, progress: userProgress }));
  };

  const logout = () => {
    setUsername('');
    setIsLoggedIn(false);
    setUserProgress({});
    localStorage.removeItem('devops_user');
    localStorage.removeItem('devops_progress');
  };

  const updateProgress = (lessonId, completed) => {
    setUserProgress(prev => {
      const next = { ...prev };
      if (completed) {
        next[lessonId] = true;
      } else {
        delete next[lessonId];
      }
      localStorage.setItem('devops_progress', JSON.stringify(next));
      return next;
    });
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, username, userProgress, login, logout, updateProgress }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useProgress = () => {
  const { userProgress, updateProgress } = useAuth();
  return { userProgress, updateProgress };
};