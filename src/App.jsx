import { useState } from 'react';
import ExperimentForm from './components/ExperimentForm';

function App() {
  const [experiments, setExperiments] = useState([]);
  const [filter, setFilter] = useState('Все');

  const addExperiment = (name, status) => {
    setExperiments([...experiments, { id: Date.now(), name, status }]);
  };

  const deleteExperiment = (id) => {
    setExperiments(experiments.filter((exp) => exp.id !== id));
  };

  // Фильтрация
  const filtered = filter === 'Все' 
    ? experiments 
    : experiments.filter((e) => e.status === filter);
    
  // Подсчёт завершённых
  const completedCount = experiments.filter((e) => e.status === 'Завершён').length;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Учёт экспериментов</h1>
      <ExperimentForm onAdd={addExperiment} />
      
      {/* Фильтр */}
      <div style={{ margin: '15px 0' }}>
        <label>Фильтр по статусу