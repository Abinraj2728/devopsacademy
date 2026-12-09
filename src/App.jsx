import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import DevOpsRoadmap from './DevOpsRoadmap';
import LessonEngine from './LessonEngine';
import CourseLayout from './CourseLayout'; // <-- IMPORT NEW FILE
import { lessonsData } from './lessons';
import AuthProvider from './AuthContext';
import Login from './Login';

export default function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/roadmap" element={<DevOpsRoadmap />} />
          <Route path="/course/:language" element={<CourseLayout />} /> {/* <-- NEW ROUTE */}
          <Route path="/lesson/:id" element={<LessonEngine lessonsData={lessonsData} />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}