import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';

const AddCategory: React.FC = () => {
  const [categoryName, setCategoryName] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const { addCategory, availableColors, availableIcons } = useTasks();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (categoryName.trim()) {
      const randomColor = availableColors[Math.floor(Math.random() * availableColors.length)];
      const randomIcon = availableIcons[Math.floor(Math.random() * availableIcons.length)];
      addCategory(categoryName);
      setCategoryName('');
      setIsExpanded(false);
    }
  };

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="btn btn-primary"
        style={{ width: '100%' }}
      >
        <span>+</span>
        Adicionar Categoria
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="add-category-form">
      <div style={{ marginBottom: '1rem' }}>
        <label 
          htmlFor="categoryName" 
          style={{
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: 'var(--gray-700)',
            marginBottom: '0.5rem'
          }}
        >
          Nome da Categoria
        </label>
        <input
          id="categoryName"
          type="text"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          placeholder="Ex: Trabalho, Estudos, Pessoal..."
          className="input-field"
          autoFocus
        />
      </div>
      
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
          Criar Categoria
        </button>
        <button
          type="button"
          onClick={() => setIsExpanded(false)}
          className="btn btn-secondary"
        >
          Cancelar
        </button>
      </div>
      
      <div style={{ 
        fontSize: '0.75rem', 
        color: 'var(--gray-500)',
        marginTop: '0.75rem'
      }}>
        Dica: Use nomes descritivos para organizar suas tarefas.
      </div>
    </form>
  );
};

export default AddCategory;