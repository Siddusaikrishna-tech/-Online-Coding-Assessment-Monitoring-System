import React, { useEffect, useState } from 'react';
import API from '../api';

const AdminDashboard = () => {
  const [candidates, setCandidates] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [cResp, sResp, aResp] = await Promise.all([
          API.get('/admin/candidates'),
          API.get('/admin/submissions'),
          API.get('/admin/activities')
        ]);
        setCandidates(cResp.data);
        setSubmissions(sResp.data);
        setActivities(aResp.data);
      } catch (error) {
        console.error(error);
      }
    };
    loadData();
  }, []);

  return (
    <div className="page">
      <h2>Admin Dashboard</h2>
      <section>
        <h3>Candidates</h3>
        <ul>{candidates.map((user) => <li key={user._id}>{user.name} ({user.email})</li>)}</ul>
      </section>
      <section>
        <h3>Submissions</h3>
        <ul>{submissions.map((item) => <li key={item._id}>{item.question} by {item.candidate.name}</li>)}</ul>
      </section>
      <section>
        <h3>Activity Logs</h3>
        <ul>{activities.slice(0, 10).map((log) => <li key={log._id}>{log.candidate.name}: {log.eventType}</li>)}</ul>
      </section>
    </div>
  );
};

export default AdminDashboard;
