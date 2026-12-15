import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Explore from './Explore';
import Courses from './Courses';
import Projects from './Projects';
import DevOpsRoadmap from './DevOpsRoadmap';
import LessonEngine from './LessonEngine';
import CourseLayout from './CourseLayout';
import { lessonsData } from './lessons';
import AuthProvider from './AuthContext';
import { ThemeProvider } from './ThemeProvider';
import Login from './Login';
import Register from './Register';
import PasswordReset from './PasswordReset';
import Profile from './Profile';
import Dashboard from './Dashboard';
import Certificates from './Certificates';
import AdminDashboard from './AdminDashboard';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <HashRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/reset-password" element={<PasswordReset />} />
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/roadmap" element={<DevOpsRoadmap />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/course/:language" element={<CourseLayout />} />
            <Route path="/lesson/:id" element={<LessonEngine lessonsData={lessonsData} />} />
          </Routes>
        </HashRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}