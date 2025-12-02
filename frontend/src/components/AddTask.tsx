import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';

interface AddTaskProps {
  categoryId: string;
  categoryName: string;
}

const AddTask: React.FC<AddTaskProps> = ({ categoryId, categoryName }) => {
  const [taskText, setTaskText] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTask(taskText, categoryId);
    setTaskText('');
  };

  return (
    <div className="task-form">
      <h4>Adicionar Tarefa em {categoryName}</h4>
      <form onSubmit={handleSubmit} className="form-inline">
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Descrição da tarefa"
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

export default AddTask;