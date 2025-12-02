import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';

const AddCategory: React.FC = () => {
  const [categoryName, setCategoryName] = useState('');
  const { addCategory } = useTasks();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCategory(categoryName);
    setCategoryName('');
  };

  return (
    <div className="category-form">
      <h3>Adicionar Nova Categoria</h3>
      <form onSubmit={handleSubmit} className="form-inline">
        <input
          type="text"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          placeholder="Nome da categoria"
          className="input-field"
          required
        />
        <button type="submit" className="btn btn-primary btn-sm">
          Adicionar
        </button>
      </form>
    </div>
  );
};

export default AddCategory;