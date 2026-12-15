import { useState, useMemo } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { useTheme } from '../ThemeProvider';
import {
  Home as HomeIcon,
  Compass as CompassIcon,
  BookOpen as BookOpenIcon,
  Map as MapIcon,
  Folder as FolderIcon,
  LayoutDashboard as DashboardIcon,
  Award as AwardIcon,
  User as UserIcon,
  Shield as ShieldIcon,
  Menu as MenuIcon,
  X as XIcon,
  ChevronDown as ChevronDownIcon,
  LogOut as LogOutIcon,
  Moon as MoonIcon,
  Sun as SunIcon
} from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, username, logout, totalXP } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = useMemo(() => [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Explore', path: '/explore', icon: CompassIcon },
    { name: 'Courses', path: '/courses', icon: BookOpenIcon },
    { name: 'Roadmap', path: '/roadmap', icon: MapIcon },
    { name: 'Projects', path: '/projects', icon: FolderIcon },
    { name: 'Dashboard', path: '/dashboard', icon: DashboardIcon },
    { name: 'Certificates', path: '/certificates', icon: AwardIcon },
    { name: 'Profile', path: '/profile', icon: UserIcon },
    { name: 'Admin', path: '/admin', icon: ShieldIcon },
  ], []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem 2rem',
      backgroundColor: 'var(--bg-body)',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Logo/Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{
          width: '32px',
          height: '32px',
          background: 'var(--primary-gradient)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.25rem',
          fontWeight: 'bold',
          color: 'white',
        }}>D</div>
        <h1 style={{
          margin: 0,
          fontSize: '1.25rem',
          fontWeight: '600',
          color: 'var(--text-main)',
          cursor: 'pointer'
        }} onClick={() => navigate('/')}>
          DevOps<span style={{ color: 'var(--accent)' }}>Academy</span>
        </h1>
      </div>

      {/* Desktop Nav */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '2rem',
        flex: 1,
        justifyContent: 'center'
      }}>
        <div style={{
          display: 'flex',
          gap: '1.5rem',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          {navItems.map(item => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={item.name}
                onClick={() => {
                  navigate(item.path);
                  setMobileMenuOpen(false);
                }}
                style={{
                  background: 'none',
                  padding: '0.5rem 0',
                  fontSize: '0.875rem',
                  color: active ? 'var(--accent)' : 'var(--text-muted)',
                  fontWeight: active ? 600 : 400,
                  border: 'none',
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                }}
              >
                <Icon size={16} strokeWidth={active ? 2.5 : 2} style={{ opacity: active ? 1 : 0.7 }} />
                {item.name}
                {active && (
                  <div style={{
                    position: 'absolute',
                    bottom: '-5px',
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: 'var(--accent)',
                    borderRadius: '1px'
                  }} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* User Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          style={{
            padding: '0.5rem',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            color: 'var(--text-main)',
            cursor: 'pointer',
            transition: 'transform 0.15s ease',
          }}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
        </button>

        {isLoggedIn ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
          }}>
            <div style={{
              width: '28px',
              height: '28px',
              background: 'var(--primary-gradient)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.8rem',
              fontWeight: '600',
              color: 'white',
            }}>{username?.[0]?.toUpperCase() || 'U'}</div>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-main)', fontWeight: 500 }}>
                {username || 'Student'}
              </span>
              {totalXP > 0 && (
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  • {totalXP} XP
                </span>
              )}
              <LogOutIcon size={16} style={{ color: 'var(--danger)', cursor: 'pointer' }} onClick={logout} />
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'var(--primary-gradient)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '0.875rem',
              fontWeight: 500,
              transition: 'transform 0.15s ease',
            }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}