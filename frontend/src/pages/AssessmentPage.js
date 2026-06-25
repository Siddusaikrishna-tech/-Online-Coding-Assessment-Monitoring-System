import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';

const AssessmentPage = ({ user, logout }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState('');
  const [message, setMessage] = useState('');
  const [notification, setNotification] = useState('');
  const [events, setEvents] = useState([]);
  const [warningCount, setWarningCount] = useState(0);
  const notificationTimeout = useRef(null);

  useEffect(() => {
    const loadQuestion = async () => {
      try {
        const response = await API.get(`/questions/${id}`);
        setQuestion(response.data);
      } catch (error) {
        setMessage('Unable to load question. Please go back and try again.');
      }
    };
    loadQuestion();
  }, [id]);

  useEffect(() => {
    const addEvent = (type, details) => {
      setEvents((prev) => {
        const next = [...prev, { type, details, timestamp: new Date().toISOString() }];
        const nextWarningCount = next.length;
        const remaining = 4 - nextWarningCount;
        setWarningCount(nextWarningCount);

        const warningText = nextWarningCount >= 4
          ? 'Too many suspicious actions detected. You have been logged out.'
          : `Warning ${nextWarningCount}: Suspicious action detected (${details}). You have ${remaining} chance${remaining === 1 ? '' : 's'} left.`;

        setNotification(warningText);
        clearTimeout(notificationTimeout.current);
        notificationTimeout.current = setTimeout(() => setNotification(''), 4000);

        if (nextWarningCount >= 4) {
          setTimeout(() => {
            logout();
            navigate('/login');
          }, 500);
        }
        return next;
      });
    };

    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === 'c') addEvent('COPY', 'Ctrl+C pressed');
      if (e.ctrlKey && e.key === 'v') addEvent('PASTE', 'Ctrl+V pressed');
      if (e.ctrlKey && e.key === 'x') addEvent('CUT', 'Ctrl+X pressed');
      if (e.key === 'F12') addEvent('F12', 'Developer tools key pressed');
    };

    const handleContextMenu = (e) => {
      e.preventDefault();
      addEvent('RIGHT_CLICK', 'Right-click blocked');
    };

    const handleVisibilityChange = () => {
      if (document.hidden) addEvent('TAB_SWITCH', 'Tab switched away');
    };

    const handleBlur = () => addEvent('WINDOW_BLUR', 'Window lost focus');

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
    };
  }, [logout, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question) return;
    try {
      await API.post('/assessments/submit', {
        questionId: question._id,
        questionTitle: question.title,
        question: question.description,
        answer,
        events
      });
      setMessage('Assessment submitted and logs recorded');
      setAnswer('');
      setEvents([]);
      setWarningCount(0);
      navigate('/candidate');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Submission failed');
    }
  };

  useEffect(() => {
    return () => {
      clearTimeout(notificationTimeout.current);
    };
  }, []);

  return (
    <div className="page">
      <h2>Assessment</h2>
      {notification && <div className="top-notification">{notification}</div>}
      {question ? (
        <>
          <div className="warning-box">
            <h3>Important Notice</h3>
            <p>Do not perform any suspicious activity while taking the assessment. You are under watch and your actions are being monitored.</p>
            <p>On the fourth suspicious action, the system will automatically log you out and end your session.</p>
          </div>
          <p>Write your code answer for the question below. Suspicious actions are recorded automatically.</p>
          <div className="question-details">
            <h3>{question.title}</h3>
            <p>{question.description}</p>
            {question.example && <pre>{question.example}</pre>}
          </div>
          <form onSubmit={handleSubmit}>
            <label>Answer</label>
            <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} rows="10" required />
            <button type="submit">Submit</button>
          </form>
          <div className="activity-summary">
            <h3>Monitored Events</h3>
            <p>Total suspicious actions: {warningCount}</p>
            <ul>{events.slice(-5).map((event, index) => <li key={index}>{event.type} - {event.details}</li>)}</ul>
          </div>
        </>
      ) : (
        <p>Loading question...</p>
      )}
    </div>
  );
};

export default AssessmentPage;
