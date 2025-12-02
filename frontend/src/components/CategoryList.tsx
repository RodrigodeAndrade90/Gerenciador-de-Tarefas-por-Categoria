import React from 'react';
import { useTasks } from '../context/TaskContext';
import TaskList from './TaskList';
import AddTask from './AddTask';

const CategoryList: React.FC = () => {
  const { categories, deleteCategory, getTasksByCategory } = useTasks();

  return (
    <div className="categories-container">
      {categories.map((category) => (
        <div key={category.id} className="category-card">
          <div className="category-header">
            <h3 className="category-title">{category.name}</h3>
            <button
              onClick={() => deleteCategory(category.id)}
              className="btn btn-danger btn-sm"
              aria-label={`Excluir categoria ${category.name}`}
            >
              ✕
            </button>
          </div>
          
          <AddTask categoryId={category.id} categoryName={category.name} />
          
          <TaskList
            tasks={getTasksByCategory(category.id)}
            categoryName={category.name}
          />
          
          {getTasksByCategory(category.id).length === 0 && (
            <p className="empty-message">Nenhuma tarefa nesta categoria ainda.</p>
          )}
        </div>
      ))}
      
      {categories.length === 0 && (
        <div className="empty-state">
          <p>Nenhuma categoria criada ainda. Adicione sua primeira categoria!</p>
        </div>
      )}
    </div>
  );
};

export default CategoryList;