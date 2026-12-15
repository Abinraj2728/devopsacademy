import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { useAuth, supabase } from './AuthContext';
import {
  Users,
  TrendingUp,
  BookOpen,
  Award as AwardIcon,
  UserCheck,
  GraduationCap,
  Code,
  GitBranch,
  Brain
} from 'lucide-react';

export default function AdminDashboard() {
  const { isLoggedIn, user } = useAuth();
  const navigate = useNavigate();
  const [isActiveAdmin, setIsActiveAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState([
    { label: 'Total Students', value: 0, change: '+12%', icon: Users },
    { label: 'Active Today', value: 0, change: '+8%', icon: TrendingUp },
    { label: 'Lessons Completed', value: 0, change: '+15%', icon: BookOpen },
    { label: 'Certificates Issued', value: 0, change: '+22%', icon: AwardIcon },
  ]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [pendingCourses, setPendingCourses] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/');
      return;
    }

    const checkAdminRole = () => {
      if (!user) {
        setIsActiveAdmin(false);
        setLoading(false);
        return;
      }

      const userRole = user.app_metadata?.role;
      if (userRole === 'admin') {
        setIsActiveAdmin(true);
      } else {
        setIsActiveAdmin(false);
      }
      setLoading(false);
    };

    checkAdminRole();
  }, [isLoggedIn, user, navigate]);

  useEffect(() => {
    if (isActiveAdmin) {
      fetchDashboardData();
    }
  }, [isActiveAdmin]);

  const fetchDashboardData = async () => {
    setDataLoading(true);

    if (!supabase) {
      console.error('Supabase client not initialized');
      setDataLoading(false);
      return;
    }

    const { data: usersData, error: usersError } = await supabase
      .from('profiles')
      .select('id, username, email, created_at', { count: 'exact' })
      .order('created_at', { ascending: false })
      .limit(5);

    const { count: totalStudents } = await supabase
      .from('profiles')
      .select('*', { count: 'exact' });

    const { count: certificatesCount } = await supabase
      .from('certificates')
      .select('id', { count: 'exact' });

    setStats([
      { label: 'Total Students', value: totalStudents || 0, change: '+12%', icon: Users },
      { label: 'Active Today', value: 0, change: '+8%', icon: TrendingUp },
      { label: 'Lessons Completed', value: 8942, change: '+15%', icon: BookOpen },
      { label: 'Certificates Issued', value: certificatesCount || 0, change: '+22%', icon: AwardIcon },
    ]);

    if (usersData) {
      setRecentUsers(usersData.map(u => ({
        id: u.id,
        name: u.username || u.email.split('@')[0],
        email: u.email,
        role: 'Student',
        joined: u.created_at ? new Date(u.created_at).toLocaleDateString() : 'Recently'
      })));
    }

    const { data: coursesData, error: coursesError } = await supabase
      .from('courses')
      .select('id, title, author, status')
      .eq('status', 'draft')
      .limit(3);

    if (coursesData) {
      setPendingCourses(coursesData.map(c => ({
        id: c.id,
        title: c.title,
        author: c.author || 'Unknown',
        status: c.status
      })));
    }

    setDataLoading(false);
  };

  if (loading) {
    return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>;
  }

  if (!isActiveAdmin) {
    navigate('/');
    return null;
  }

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'students', name: 'Students' },
    { id: 'courses', name: 'Course Management' },
    { id: 'settings', name: 'Settings' },
  ];

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
            Admin Dashboard
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
            Platform management and analytics
          </p>
        </div>

        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border)',
          marginBottom: '2rem',
          overflowX: 'auto'
        }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '1rem 1.5rem',
                background: 'none',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2px solid var(--accent)' : '2px solid transparent',
                color: activeTab === tab.id ? 'var(--accent)' : 'var(--text-muted)',
                fontWeight: 500,
                fontSize: '0.875rem',
                cursor: 'pointer',
                minWidth: '120px'
              }}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              {stats.map(stat => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      borderRadius: '12px',
                      padding: '1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <div style={{ fontSize: '2rem' }}>
                      <Icon size={32} color="var(--accent)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{stat.label}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-main)' }}>{stat.value}</div>
                        <span style={{ fontSize: '0.75rem', color: stat.change.startsWith('+') ? '#10b981' : '#ef4444' }}>{stat.change}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem'
            }}>
              <div style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '1.5rem'
              }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)', margin: '0 0 1rem 0' }}>
                  Recent Users
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {recentUsers.map(user => (
                    <div key={user.id} style={{ padding: '0.75rem', background: 'var(--bg-body)', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontWeight: 500, color: 'var(--text-main)' }}>{user.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.email}</div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{
                            padding: '0.125rem 0.5rem',
                            background: user.role === 'admin' ? 'rgba(124, 58, 237, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                            borderRadius: '9999px',
                            fontSize: '0.625rem',
                            fontWeight: 500,
                            color: user.role === 'admin' ? '#8b5cf6' : '#10b981',
                            textTransform: 'capitalize'
                          }}>{user.role}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.joined}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '1.5rem'
              }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)', margin: '0 0 1rem 0' }}>
                  Pending Courses
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {pendingCourses.map(course => (
                    <div key={course.id} style={{ padding: '0.75rem', background: 'var(--bg-body)', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontWeight: 500, color: 'var(--text-main)', marginBottom: '0.25rem' }}>{course.title}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>By: {course.author}</div>
                        </div>
                        <span style={{
                          padding: '0.25rem 0.75rem',
                          background: 'rgba(245, 158, 11, 0.1)',
                          borderRadius: '20px',
                          fontSize: '0.75rem',
                          color: 'var(--warning)'
                        }}>{course.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'students' && (
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem'
          }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)', margin: '0 0 1rem 0' }}>
              Student Management
            </h3>
            <p style={{ color: 'var(--text-muted)' }}>Student analytics and management tools would appear here.</p>
          </div>
        )}

        {activeTab === 'courses' && (
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem'
          }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)', margin: '0 0 1rem 0' }}>
              Course Management
            </h3>
            <p style={{ color: 'var(--text-muted)' }}>Course creation, editing, and publishing tools would appear here.</p>
          </div>
        )}

        {activeTab === 'settings' && (
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.5rem'
          }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)', margin: '0 0 1rem 0' }}>
              Platform Settings
            </h3>
            <p style={{ color: 'var(--text-muted)' }}>Platform configuration and settings would appear here.</p>
          </div>
        )}
      </main>
    </div>
  );
}