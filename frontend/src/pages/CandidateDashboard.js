import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

const CandidateDashboard = ({ user }) => {
  const [questions, setQuestions] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await API.get('/questions');
        setQuestions(response.data);
      } catch (error) {
        setMessage('Unable to load questions. Please try again later.');
      }
    };
    loadQuestions();
  }, []);

  return (
    <div className="page">
      <h2>Candidate Dashboard</h2>
      <p>Welcome, {user.name}. Choose a coding question and start solving it.</p>
      {message && <p className="message">{message}</p>}
      <ul className="question-list">
        {questions.map((question) => (
          <li key={question._id} className="question-card">
            <h3>{question.title}</h3>
            <p>{question.description}</p>
            <p><strong>Difficulty:</strong> {question.difficulty}</p>
            <Link to={`/assessment/${question._id}`} className="button">Solve</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CandidateDashboard;
