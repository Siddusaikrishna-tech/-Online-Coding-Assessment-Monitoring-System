import React, { useEffect, useState } from 'react';
import API from '../api';

const AssessmentPage = ({ user }) => {
  const [answer, setAnswer] = useState('');
  const [message, setMessage] = useState('');
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const addEvent = (type, details) => {
      setEvents((prev) => [...prev, { type, details, timestamp: new Date().toISOString() }]);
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
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/assessments/submit', {
        question: 'Solve the problem: Reverse a string',
        answer,
        events
      });
      setMessage('Assessment submitted and logs recorded');
      setAnswer('');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Submission failed');
    }
  };

  return (
    <div className="page">
      <h2>Assessment</h2>
      <p>Write your code answer and submit when ready. Suspicious actions are recorded automatically.</p>
      <form onSubmit={handleSubmit}>
        <label>Question</label>
        <textarea value="Reverse a string in JavaScript" disabled />
        <label>Answer</label>
        <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} rows="10" required />
        <button type="submit">Submit</button>
      </form>
      <div className="activity-summary">
        <h3>Monitored Events</h3>
        <p>Total events: {events.length}</p>
        <ul>{events.slice(-5).map((event, index) => <li key={index}>{event.type} - {event.details}</li>)}</ul>
      </div>
      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default AssessmentPage;
