import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

const QuestionsPage = ({ user }) => {
  const [questions, setQuestions] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await API.get('/questions');
        setQuestions(response.data);
      } catch (error) {
        setMessage('Failed to load questions');
      }
    };
    loadQuestions();
  }, []);

  return (
    <div className="page">
      <h2>Coding Questions</h2>
      <p>Select a question to start solving.</p>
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

export default QuestionsPage;
