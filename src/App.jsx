import { useState, useEffect } from 'react';
import ExperimentForm from './components/ExperimentForm';

function App() {
  // Загрузка из localStorage
  const [experiments, setExperiments] = useState(() => {
    const saved = localStorage.getItem('experiments');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('Все');

  // Сохранение в localStorage
  useEffect(() => {
    localStorage.setItem('experiments', JSON.stringify(experiments));
  }, [experiments]);

  const addExperiment = (name, status) => {
    setExperiments([...experiments, { id: Date.now(), name, status }]);
  };

  const deleteExperiment = (id) => {
    setExperiments(experiments.filter((exp) => exp.id !== id));
  };

  const filtered = filter === 'Все' 
    ? experiments 
    : experiments.filter((e) => e.status === filter);
    
  const completedCount = experiments.filter((e) => e.status === 'Завершён').length;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Учёт экспериментов</h1>
      <ExperimentForm onAdd={addExperiment} />
      
      <div style={{ margin: '15px 0' }}>
        <label>Фильтр по статусу: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="Все">Все</option>
          <option value="План">План</option>
          <option value="В процессе">В процессе</option>
          <option value="Завершён">Завершён</option>
        </select>
      </div>

      <p>Завершённых экспериментов: <strong>{completedCount}</strong></p>

      <ul>
        {filtered.map((exp) => (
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