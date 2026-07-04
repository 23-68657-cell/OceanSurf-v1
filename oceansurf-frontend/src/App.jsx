import { useState, useEffect } from 'react';
import Login from './Login.jsx';
import Register from './Register.jsx';
import Dashboard from './Dashboard.jsx';
import './App.css';

function App() {
  const [teacher, setTeacher] = useState(null);
  const [authView, setAuthView] = useState('register');
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const savedTeacher = localStorage.getItem('oceansurf_teacher');
    const savedToken = localStorage.getItem('oceansurf_token');
    if (savedTeacher && savedToken) {
      setTeacher(JSON.parse(savedTeacher));
    }
    setCheckingSession(false);
  }, []);

  function handleLogout() {
    localStorage.removeItem('oceansurf_token');
    localStorage.removeItem('oceansurf_teacher');
    setTeacher(null);
    setAuthView('login');
  }

  if (checkingSession) return null;

  if (!teacher) {
    if (authView === 'login') {
      return (
        <Login
          onLoginSuccess={(t) => setTeacher(t)}
          onSwitchToRegister={() => setAuthView('register')}
        />
      );
    } else {
      return (
        <Register
          onRegisterSuccess={(t) => setTeacher(t)}
          onSwitchToLogin={() => setAuthView('login')}
        />
      );
    }
  }

  return (
    <Dashboard teacher={teacher} onLogout={handleLogout} />
  );
}

export default App;