import { useState } from 'react';

export default function ExperimentForm({ onAdd }) {
  const [name, setName] = useState('');
  const [status, setStatus] = useState('План');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name.trim(), status);
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Название эксперимента"
        required
<<<<<<< HEAD
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
=======
        style={{ marginRight: '10px', padding: '5px' }}
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={{ marginRight: '10px', padding: '5px' }}
      >
>>>>>>> feature/localstorage
        <option value="План">План</option>
        <option value="В процессе">В процессе</option>
        <option value="Завершён">Завершён</option>
      </select>
<<<<<<< HEAD
      <button type="submit">Добавить</button>
=======
      <button type="submit" style={{ padding: '5px 10px' }}>Добавить</button>
>>>>>>> feature/localstorage
    </form>
  );
}