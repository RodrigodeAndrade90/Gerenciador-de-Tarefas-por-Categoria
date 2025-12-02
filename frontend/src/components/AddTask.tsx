import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';

interface AddTaskProps {
  categoryId: string;
  categoryName: string;
}

const AddTask: React.FC<AddTaskProps> = ({ categoryId, categoryName }) => {
  const [taskText, setTaskText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const { addTask } = useTasks();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskText.trim()) {
      addTask(taskText, categoryId);
      setTaskText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-inline">
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={`Adicionar tarefa em ${categoryName}...`}
        className="input-field"
        style={{
          borderColor: isFocused ? 'var(--primary)' : 'var(--gray-300)',
          boxShadow: isFocused ? '0 0 0 3px rgba(99, 102, 241, 0.1)' : 'none'
        }}
      />
      <button 
        type="submit" 
        className="btn btn-primary"
        disabled={!taskText.trim()}
      >
        <span>+</span>
        Adicionar
      </button>
    </form>
  );
};

export default AddTask;