import { useState } from 'react';
import ExperimentForm from './components/ExperimentForm';

function App() {
  const [experiments, setExperiments] = useState([]);

  const addExperiment = (name, status) => {
    setExperiments([...experiments, { id: Date.now(), name, status }]);
  };

  const deleteExperiment = (id) => {
    setExperiments(experiments.filter((exp) => exp.id !== id));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Учёт экспериментов</h1>
      <ExperimentForm onAdd={addExperiment} />
      <ul>
        {experiments.map((exp) => (
          <li key={exp.id} style={{ marginBottom: '8px' }}>
            <strong>{exp.name}</strong> — {exp.status}{' '}
            <button onClick={() => deleteExperiment(exp.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;