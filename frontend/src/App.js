import React, { useEffect, useState } from 'react';
import api from './api';

function App() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState('');

  useEffect(() => {
    api.get('/projects').then(res => setProjects(res.data));
  }, []);

  const addProject = () => {
    api.post('/projects', { title }).then(res =>
      setProjects([...projects, res.data])
    );
  };

  return (
    <div>
      <h2>Project Management Tool</h2>
      <input onChange={e => setTitle(e.target.value)} placeholder="Project title" />
      <button onClick={addProject}>Add Project</button>
      <ul>
        {projects.map(p => <li key={p._id}>{p.title}</li>)}
      </ul>
    </div>
  );
}

export default App;
