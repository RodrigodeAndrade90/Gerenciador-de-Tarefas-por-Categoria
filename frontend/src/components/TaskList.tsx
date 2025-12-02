import React, { useState } from 'react';
import { Task } from '../context/TaskContext';
import { useTasks } from '../context/TaskContext';
import ConfirmModal from './ConfirmModal';

interface TaskListProps {
  tasks: Task[];
  categoryName: string;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, categoryName }) => {
  const { toggleTask, deleteTask } = useTasks();
  const [modalOpen, setModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<{
    id: string;
    text: string;
  } | null>(null);

  const handleDeleteClick = (taskId: string, taskText: string) => {
    setTaskToDelete({ id: taskId, text: taskText });
    setModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (taskToDelete) {
      deleteTask(taskToDelete.id);
      setModalOpen(false);
      setTaskToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setModalOpen(false);
    setTaskToDelete(null);
  };

  const completedTasks = tasks.filter(task => task.completed);
  const pendingTasks = tasks.filter(task => !task.completed);

  return (
    <>
      {pendingTasks.length > 0 && (
        <div className="tasks-section">
          <div className="section-header">
            <h4 className="section-title">Tarefas Pendentes</h4>
            <span className="task-count">{pendingTasks.length}</span>
          </div>
          <div className="task-items">
            {pendingTasks.map((task) => (
              <div key={task.id} className="task-item">
                <div 
                  className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                  onClick={() => toggleTask(task.id)}
                  role="checkbox"
                  aria-checked={task.completed}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleTask(task.id);
                    }
                  }}
                />
                <span className="task-text">{task.text}</span>
                <div className="task-actions">
                  <button
                    onClick={() => handleDeleteClick(task.id, task.text)}
                    className="btn btn-danger btn-xs btn-icon"
                    aria-label={`Excluir tarefa "${task.text}"`}
                    title="Excluir tarefa"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {completedTasks.length > 0 && (
        <div className="tasks-section">
          <div className="section-header">
            <h4 className="section-title">Tarefas Concluídas</h4>
            <span className="task-count">{completedTasks.length}</span>
          </div>
          <div className="task-items">
            {completedTasks.map((task) => (
              <div key={task.id} className="task-item completed">
                <div 
                  className="task-checkbox checked"
                  onClick={() => toggleTask(task.id)}
                  role="checkbox"
                  aria-checked={task.completed}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleTask(task.id);
                    }
                  }}
                />
                <span className="task-text completed">{task.text}</span>
                <div className="task-actions">
                  <button
                    onClick={() => handleDeleteClick(task.id, task.text)}
                    className="btn btn-danger btn-xs btn-icon"
                    aria-label={`Excluir tarefa "${task.text}"`}
                    title="Excluir tarefa"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={modalOpen}
        title="Excluir Tarefa"
        message={
          taskToDelete
            ? `Tem certeza que deseja excluir a tarefa "${taskToDelete.text}"? Esta ação não pode ser desfeita.`
            : ''
        }
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        confirmText="Sim, excluir tarefa"
      />
    </>
  );
};

export default TaskList;