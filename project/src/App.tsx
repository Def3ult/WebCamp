import { useState } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import LecturesPage from './components/LecturesPage';
import { Student, Course } from './lib/supabase';

type View = 'login' | 'dashboard' | 'lectures';

function App() {
  const [currentView, setCurrentView] = useState<View>('login');
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const handleLogin = (student: Student) => {
    setCurrentStudent(student);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentStudent(null);
    setSelectedCourse(null);
    setCurrentView('login');
  };

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    setCurrentView('lectures');
  };

  const handleBackToDashboard = () => {
    setSelectedCourse(null);
    setCurrentView('dashboard');
  };

  return (
    <>
      {currentView === 'login' && <LoginPage onLogin={handleLogin} />}

      {currentView === 'dashboard' && currentStudent && (
        <Dashboard
          student={currentStudent}
          onLogout={handleLogout}
          onSelectCourse={handleSelectCourse}
        />
      )}

      {currentView === 'lectures' && selectedCourse && (
        <LecturesPage
          course={selectedCourse}
          onBack={handleBackToDashboard}
        />
      )}
    </>
  );
}

export default App;
