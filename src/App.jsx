import { useState } from 'react';
import ExperimentForm from './components/ExperimentForm';

function App() {
  const [experiments, setExperiments] = useState([]);

  const addExperiment = (name, status) => {
    setExperiments([...experiments, { id: Date.now(), name, status }]);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Учёт экспериментов</h1>
      <ExperimentForm onAdd={addExperiment} />
    </div>
  );
}

export default App;