import React, { createContext, useState, useContext, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  categoryId: string;
}

export interface Category {
  id: string;
  name: string;
}

interface TaskContextType {
  categories: Category[];
  tasks: Task[];
  addCategory: (name: string) => void;
  addTask: (text: string, categoryId: string) => void;
  toggleTask: (taskId: string) => void;
  deleteCategory: (categoryId: string) => void;
  deleteTask: (taskId: string) => void;
  getTasksByCategory: (categoryId: string) => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [categories, setCategories] = useState<Category[]>([
    { id: '1', name: 'Trabalho' },
    { id: '2', name: 'Estudos' },
    { id: '3', name: 'Pessoal' }
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'Finalizar relatório', completed: true, categoryId: '1' },
    { id: '2', text: 'Enviar e-mail para equipe', completed: false, categoryId: '1' },
    { id: '3', text: 'Resolver exercícios de React', completed: false, categoryId: '2' },
    { id: '4', text: 'Revisar Context API', completed: true, categoryId: '2' },
    { id: '5', text: 'Comprar mantimentos', completed: false, categoryId: '3' },
    { id: '6', text: 'Ir à academia', completed: false, categoryId: '3' }
  ]);

  const addCategory = (name: string) => {
    if (name.trim() === '') return;
    
    const newCategory: Category = {
      id: uuidv4(),
      name: name.trim()
    };
    
    setCategories(prev => [...prev, newCategory]);
  };

  const addTask = (text: string, categoryId: string) => {
    if (text.trim() === '') return;
    
    const newTask: Task = {
      id: uuidv4(),
      text: text.trim(),
      completed: false,
      categoryId
    };
    
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (taskId: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteCategory = (categoryId: string) => {
    setCategories(prev => prev.filter(cat => cat.id !== categoryId));
    setTasks(prev => prev.filter(task => task.categoryId !== categoryId));
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const getTasksByCategory = (categoryId: string) => {
    return tasks.filter(task => task.categoryId === categoryId);
  };

  return (
    <TaskContext.Provider
      value={{
        categories,
        tasks,
        addCategory,
        addTask,
        toggleTask,
        deleteCategory,
        deleteTask,
        getTasksByCategory
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};