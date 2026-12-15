import { createContext, useContext, useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

// Allow multiple variable name conventions
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_PUBLIC_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;

export { supabaseUrl, supabasePublishableKey };

export const supabase = supabaseUrl && supabasePublishableKey
  ? createClient(supabaseUrl, supabasePublishableKey)
  : null;

const AuthContextDefault = {
  isLoggedIn: false,
  user: null,
  username: '',
  role: '',
  userProgress: {},
  xp: 0,
  totalXP: 0,
  loading: true,
  login: async () => {
    const data = JSON.parse(localStorage.getItem('devops_user') || 'null');
    return { data, error: null };
  },
  logout: async () => {},
  signUp: async () => ({ data: null, error: null }),
  resetPassword: async () => ({ error: null }),
  updateProgress: () => {},
};

const AuthContext = createContext(AuthContextDefault);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('');
  const [userProgress, setUserProgress] = useState({});
  const [xp, setXp] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      const storedUser = localStorage.getItem('devops_user');

      if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();

        if (session && session.user) {
          setIsLoggedIn(true);
          setUser(session.user);
          setUsername(session.user.user_metadata?.username || session.user.email.split('@')[0]);
          fetchUserProfile(session.user.id);
          setLoading(false);
          return;
        }
      }

      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setIsLoggedIn(true);
        setUser(null);
        setUsername(userData.username || 'Guest');
        setRole(userData.role || '');
        setUserProgress(userData.progress || {});
        setXp(userData.xp || 0);
        setTotalXP(userData.totalXP || userData.xp || 0);
      } else {
        setIsLoggedIn(true);
        setUser(null);
        setUsername('Guest');
        setRole('student');
        setUserProgress({});
        setXp(0);
        setTotalXP(0);
      }
      setLoading(false);
    };

    restoreSession();

    if (supabase) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
        if (session && session.user) {
          setIsLoggedIn(true);
          setUser(session.user);
          setUsername(session.user.user_metadata?.username || session.user.email.split('@')[0]);
          fetchUserProfile(session.user.id);
        } else {
          setIsLoggedIn(false);
          setUser(null);
          setUsername('');
          setRole('');
          setUserProgress({});
          setXp(0);
          setTotalXP(0);
        }
        setLoading(false);
      });

      return () => subscription.unsubscribe();
    }
  }, []);

  const fetchUserProfile = async (userId) => {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('username, xp, progress, total_xp')
        .eq('id', userId)
        .single();

      if (data) {
        setUsername(data.username || '');
        setXp(data.xp || 0);
        setTotalXP(data.total_xp || data.xp || 0);
        setUserProgress(data.progress || {});
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const signUp = async (email, password, username) => {
    if (!supabaseUrl || !supabase) {
      localStorage.setItem('devops_user', JSON.stringify({
        username,
        email,
        role: 'student',
        progress: {},
        xp: 0,
        totalXP: 0,
        joinedAt: Date.now()
      }));
      setIsLoggedIn(true);
      setUser(null);
      setUsername(username);
      setRole('student');
      setUserProgress({});
      setXp(0);
      setTotalXP(0);
      return { data: { user: { email } }, error: null };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username }
      }
    });

    if (error) throw error;

    if (data.user) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: data.user.id,
          username,
          email,
          xp: 0,
          progress: {}
        });

      if (profileError) throw profileError;

      return { data, error: null };
    }

    return { data, error: null };
  };

  const login = async (emailOrUsername, password) => {
    const useSupabase = import.meta.env.VITE_SUPABASE_URL && password;

    if (!useSupabase || !supabase) {
      const userData = JSON.parse(localStorage.getItem('devops_user') || 'null');
      if (userData) {
        setIsLoggedIn(true);
        setUser(null);
        setUsername(userData.username || emailOrUsername || 'Guest');
        setRole(userData.role || '');
        setUserProgress(userData.progress || {});
        setXp(userData.xp || 0);
        setTotalXP(userData.totalXP || userData.xp || 0);
      } else {
        setIsLoggedIn(true);
        setUser(null);
        setUsername(emailOrUsername || 'Guest');
        setRole('student');
        setUserProgress({});
        setXp(0);
        setTotalXP(0);
        localStorage.setItem('devops_user', JSON.stringify({
          username: emailOrUsername || 'Guest',
          role: 'student',
          progress: {},
          xp: 0,
          totalXP: 0
        }));
      }
      setLoading(false);
      return { data: { user: { email: emailOrUsername } }, error: null };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: emailOrUsername,
      password
    });

    if (error) throw error;
    return { data, error: null };
  };

  const logout = async () => {
    setUsername('');
    setRole('');
    setUserProgress({});
    setXp(0);
    setTotalXP(0);
    localStorage.removeItem('devops_user');
    if (supabaseUrl && supabase) {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    }
  };

  const resetPassword = async (email) => {
    if (!supabaseUrl || !supabase) {
      alert('Password reset requires a configured Supabase backend');
      return { error: null };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) throw error;
    return { error: null };
  };

  const updateProgress = (lessonId, completed, xpEarned = 0) => {
    setUserProgress(prev => {
      const next = { ...prev };
      if (completed) {
        next[lessonId] = { completed: true, timestamp: Date.now() };
      } else {
        delete next[lessonId];
      }

      if (xpEarned > 0) {
        setXp(prevXp => prevXp + xpEarned);

        if (supabaseUrl && supabase) {
          fetch(`/api/update-xp?lessonId=${lessonId}&xp=${xpEarned}`, { method: 'POST' })
            .catch(err => console.error('Could not update XP on server:', err));
        }

        const currentUserData = JSON.parse(localStorage.getItem('devops_user') || 'null');
        if (currentUserData) {
          localStorage.setItem('devops_user', JSON.stringify({
            ...currentUserData,
            progress: next,
            xp: prevXp + xpEarned,
            totalXP: (currentUserData.totalXP || currentUserData.xp || 0) + xpEarned
          }));
        }
      }

      return next;
    });
  };

  const updateProfile = async (updates) => {
    if (!user || !supabase) return;

    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id);

    if (error) throw error;
  };

  const enrollInCourse = async (courseId) => {
    if (!user || !supabase) return;

    const { error } = await supabase
      .from('enrollments')
      .insert({
        user_id: user.id,
        course_id: courseId,
        enrolled_at: new Date().toISOString()
      });

    if (error) throw error;
  };

  const completeLesson = async (lessonId, courseId) => {
    if (!user || !supabase) return;

    const { error } = await supabase
      .from('lesson_progress')
      .upsert({
        user_id: user.id,
        lesson_id: lessonId,
        completed: true,
        completed_at: new Date().toISOString()
      }, { upsert: true });

    if (error) throw error;
  };

  const value = {
    isLoggedIn,
    user,
    username,
    role,
    userProgress,
    xp,
    totalXP,
    loading,
    login,
    logout,
    signUp,
    resetPassword,
    updateProgress,
    updateProfile,
    enrollInCourse,
    completeLesson,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useProgress = () => {
  const { userProgress, updateProgress } = useAuth();
  return { userProgress, updateProgress };
};

export { AuthContext };
export default AuthProvider;
