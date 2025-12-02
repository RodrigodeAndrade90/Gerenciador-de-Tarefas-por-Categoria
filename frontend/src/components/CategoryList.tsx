import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskList from './TaskList';
import AddTask from './AddTask';
import ConfirmModal from './ConfirmModal';

const CategoryList: React.FC = () => {
  const { categories, deleteCategory, getTasksByCategory, getCategoryStats } = useTasks();
  const [modalOpen, setModalOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<{
    id: string;
    name: string;
    taskCount: number;
  } | null>(null);

  const handleDeleteClick = (categoryId: string, categoryName: string) => {
    const tasks = getTasksByCategory(categoryId);
    setCategoryToDelete({
      id: categoryId,
      name: categoryName,
      taskCount: tasks.length
    });
    setModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (categoryToDelete) {
      deleteCategory(categoryToDelete.id);
      setModalOpen(false);
      setCategoryToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setModalOpen(false);
    setCategoryToDelete(null);
  };

  if (categories.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3 className="empty-title">Nenhuma Categoria Criada</h3>
        <p className="empty-description">
          Comece criando sua primeira categoria para organizar suas tarefas.
          Clique em "Adicionar Categoria" na barra lateral.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="categories-grid">
        {categories.map((category) => {
          const stats = getCategoryStats(category.id);
          const tasks = getTasksByCategory(category.id);
          
          return (
            <div key={category.id} className="category-card">
              <div className="category-header">
                <div className="category-title-container">
                  <div 
                    className="category-icon"
                    style={{ background: category.color }}
                  >
                    {category.icon}
                  </div>
                  <h3 className="category-title">{category.name}</h3>
                </div>
                
                <div className="category-actions">
                  <button
                    onClick={() => handleDeleteClick(category.id, category.name)}
                    className="btn btn-danger btn-sm btn-icon"
                    aria-label={`Excluir categoria ${category.name}`}
                    title="Excluir categoria"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              
              <div className="category-stats">
                <div className="stat-item">
                  <div className="stat-dot completed"></div>
                  <span>{stats.completed} concluídas</span>
                </div>
                <div className="stat-item">
                  <div className="stat-dot pending"></div>
                  <span>{stats.pending} pendentes</span>
                </div>
                <div className="progress-bar" style={{ flex: 1, margin: 0 }}>
                  <div 
                    className="progress-fill" 
                    style={{ width: `${stats.completionPercentage}%` }}
                  />
                </div>
                <div className="stat-item">
                  <span style={{ fontWeight: 600 }}>{stats.completionPercentage}%</span>
                </div>
              </div>
              
              <div className="task-list">
                <TaskList
                  tasks={tasks}
                  categoryName={category.name}
                />
                
                {tasks.length === 0 && (
                  <div className="empty-state" style={{ 
                    padding: '2rem', 
                    margin: '1rem 0',
                    border: '1px dashed var(--gray-300)'
                  }}>
                    <div className="empty-icon" style={{ fontSize: '1.5rem' }}>📝</div>
                    <p className="empty-description" style={{ fontSize: '0.875rem' }}>
                      Nenhuma tarefa nesta categoria
                    </p>
                  </div>
                )}
              </div>
              
              <div className="add-task-form">
                <AddTask categoryId={category.id} categoryName={category.name} />
              </div>
            </div>
          );
        })}
      </div>

      <ConfirmModal
        isOpen={modalOpen}
        title="Excluir Categoria"
        message={
          categoryToDelete
            ? `Tem certeza que deseja excluir a categoria "${categoryToDelete.name}"? ${
                categoryToDelete.taskCount > 0
                  ? `Esta ação também excluirá ${categoryToDelete.taskCount} ${
                      categoryToDelete.taskCount === 1 ? 'tarefa' : 'tarefas'
                    } associada${categoryToDelete.taskCount === 1 ? '' : 's'}.`
                  : ''
              } Esta ação não pode ser desfeita.`
            : ''
        }
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </>
  );
};

export default CategoryList;