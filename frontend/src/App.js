import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import CandidateDashboard from './pages/CandidateDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AssessmentPage from './pages/AssessmentPage';

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="app-shell">
        <header>
          <h1>Online Coding Assessment Monitoring</h1>
          <nav>
            <Link to="/">Home</Link>
            {!user && <Link to="/login">Login</Link>}
            {!user && <Link to="/register">Register</Link>}
            {user && <button onClick={handleLogout}>Logout</button>}
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
          <Route path="/candidate" element={user ? <CandidateDashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/assessment/:id" element={user ? <AssessmentPage user={user} logout={handleLogout} /> : <Navigate to="/login" />} />
          <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
};

const Home = ({ user }) => (
  <div className="page">
    <h2>Welcome to the Assessment Monitoring System</h2>
    <p>This simple app helps record suspicious actions during online coding assessments.</p>
    <p>{user ? `Logged in as ${user.name}` : 'Please register or login to start.'}</p>
    <div className="button-row">
      <Link to="/candidate" className="button">
        View Questions
      </Link>
    </div>
  </div>
);

export default App;
