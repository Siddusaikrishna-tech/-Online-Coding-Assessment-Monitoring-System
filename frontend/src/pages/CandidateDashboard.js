import React from 'react';
import { Link } from 'react-router-dom';

const CandidateDashboard = ({ user }) => {
  return (
    <div className="page">
      <h2>Candidate Dashboard</h2>
      <p>Welcome, {user.name}. Start your assessment and the system will monitor suspicious actions.</p>
      <Link to="/assessment" className="button">Start Assessment</Link>
    </div>
  );
};

export default CandidateDashboard;
