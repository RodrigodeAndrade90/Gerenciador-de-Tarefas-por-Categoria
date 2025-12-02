import React, { createContext, useState, useContext, ReactNode, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
  createdAt: Date;
}

interface TaskContextType {
  // Estados
  categories: Category[];
  tasks: Task[];
  
  // Ações para Categorias
  addCategory: (name: string) => void;
  editCategory: (categoryId: string, name: string) => void;
  deleteCategory: (categoryId: string) => void;
  
  // Ações para Tarefas
  addTask: (text: string, categoryId: string) => void;
  editTask: (taskId: string, text: string) => void;
  toggleTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  deleteAllTasksInCategory: (categoryId: string) => void;
  
  // Getters
  getTasksByCategory: (categoryId: string) => Task[];
  getCategoryById: (categoryId: string) => Category | undefined;
  getTaskById: (taskId: string) => Task | undefined;
  
  // Estatísticas
  getCategoryStats: (categoryId: string) => {
    total: number;
    completed: number;
    pending: number;
    completionPercentage: number;
  };
  getGlobalStats: () => {
    totalCategories: number;
    totalTasks: number;
    completedTasks: number;
    pendingTasks: number;
    overallCompletion: number;
  };
  
  // Persistência
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
  clearAllData: () => void;
  
  // Filtros
  filterTasks: (options: {
    categoryId?: string;
    completed?: boolean;
    searchText?: string;
  }) => Task[];
  
  // Cores e ícones disponíveis
  availableColors: string[];
  availableIcons: string[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
  children: ReactNode;
}

// Cores e ícones pré-definidos
const AVAILABLE_COLORS = [
  '#4a90e2', // Azul
  '#50c878', // Verde
  '#ff6b6b', // Vermelho
  '#ffa500', // Laranja
  '#9b59b6', // Roxo
  '#1abc9c', // Turquesa
  '#e74c3c', // Vermelho escuro
  '#3498db', // Azul claro
  '#2ecc71', // Verde claro
  '#f1c40f', // Amarelo
];

const AVAILABLE_ICONS = [
  '💼', '📚', '🏠', '🛒', '🏥', '🎯', '✈️', '🎨', '🏋️', '🎮',
  '🎵', '🎬', '📱', '💻', '📞', '📧', '📅', '⏰', '💰', '❤️'
];

// Dados iniciais padrão
const DEFAULT_CATEGORIES: Category[] = [
  { 
    id: 'work', 
    name: 'Trabalho', 
    color: AVAILABLE_COLORS[0],
    icon: '💼',
    createdAt: new Date() 
  },
  { 
    id: 'study', 
    name: 'Estudos', 
    color: AVAILABLE_COLORS[1],
    icon: '📚',
    createdAt: new Date() 
  },
  { 
    id: 'personal', 
    name: 'Pessoal', 
    color: AVAILABLE_COLORS[2],
    icon: '❤️',
    createdAt: new Date() 
  }
];

const DEFAULT_TASKS: Task[] = [
  { 
    id: 'task-1', 
    text: 'Finalizar relatório', 
    completed: true, 
    categoryId: 'work',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-12')
  },
  { 
    id: 'task-2', 
    text: 'Enviar e-mail para equipe', 
    completed: false, 
    categoryId: 'work',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  { 
    id: 'task-3', 
    text: 'Resolver exercícios de React', 
    completed: false, 
    categoryId: 'study',
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08')
  },
  { 
    id: 'task-4', 
    text: 'Revisar Context API', 
    completed: true, 
    categoryId: 'study',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-07')
  },
  { 
    id: 'task-5', 
    text: 'Comprar mantimentos', 
    completed: false, 
    categoryId: 'personal',
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14')
  }
];

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  // Inicializar estados com dados do localStorage ou padrões
  const [categories, setCategories] = useState<Category[]>(() => {
    const savedData = localStorage.getItem('taskManagerData');
    if (savedData) {
      try {
        const data = JSON.parse(savedData);
        return data.categories.map((cat: any) => ({
          ...cat,
          createdAt: new Date(cat.createdAt)
        }));
      } catch (error) {
        console.error('Erro ao carregar categorias:', error);
        return DEFAULT_CATEGORIES;
      }
    }
    return DEFAULT_CATEGORIES;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedData = localStorage.getItem('taskManagerData');
    if (savedData) {
      try {
        const data = JSON.parse(savedData);
        return data.tasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt)
        }));
      } catch (error) {
        console.error('Erro ao carregar tarefas:', error);
        return DEFAULT_TASKS;
      }
    }
    return DEFAULT_TASKS;
  });

  // Salvar automaticamente no localStorage quando houver mudanças
  useEffect(() => {
    const saveData = () => {
      const data = {
        categories: categories.map(cat => ({
          ...cat,
          createdAt: cat.createdAt.toISOString()
        })),
        tasks: tasks.map(task => ({
          ...task,
          createdAt: task.createdAt.toISOString(),
          updatedAt: task.updatedAt.toISOString()
        }))
      };
      localStorage.setItem('taskManagerData', JSON.stringify(data));
    };

    // Debounce para evitar muitas gravações
    const timeoutId = setTimeout(saveData, 500);
    return () => clearTimeout(timeoutId);
  }, [categories, tasks]);

  // ========== FUNÇÕES DE CATEGORIA ==========

  const addCategory = useCallback((name: string) => {
    if (!name.trim()) {
      console.warn('Nome da categoria não pode ser vazio');
      return;
    }

    // Verificar se já existe categoria com o mesmo nome (case insensitive)
    const normalizedNewName = name.trim().toLowerCase();
    const exists = categories.some(
      cat => cat.name.toLowerCase() === normalizedNewName
    );
    
    if (exists) {
      console.warn(`Já existe uma categoria chamada "${name}"`);
      return;
    }

    const newCategory: Category = {
      id: uuidv4(),
      name: name.trim(),
      color: AVAILABLE_COLORS[Math.floor(Math.random() * AVAILABLE_COLORS.length)],
      icon: AVAILABLE_ICONS[Math.floor(Math.random() * AVAILABLE_ICONS.length)],
      createdAt: new Date()
    };
    
    setCategories(prev => [...prev, newCategory]);
    console.log(`Categoria "${newCategory.name}" criada com sucesso`);
  }, [categories]);

  const editCategory = useCallback((categoryId: string, name: string) => {
    if (!name.trim()) {
      console.warn('Nome da categoria não pode ser vazio');
      return;
    }

    setCategories(prev =>
      prev.map(category =>
        category.id === categoryId
          ? { ...category, name: name.trim() }
          : category
      )
    );
    
    console.log(`Categoria "${name}" atualizada`);
  }, []);

  const deleteCategory = useCallback((categoryId: string) => {
    const categoryToDelete = categories.find(c => c.id === categoryId);
    if (!categoryToDelete) {
      console.warn(`Categoria com ID ${categoryId} não encontrada`);
      return;
    }

    // Contar tarefas que serão excluídas
    const tasksToDelete = tasks.filter(task => task.categoryId === categoryId);
    
    setCategories(prev => prev.filter(c => c.id !== categoryId));
    setTasks(prev => prev.filter(task => task.categoryId !== categoryId));
    
    console.log(`Categoria "${categoryToDelete.name}" excluída. ${tasksToDelete.length} tarefas removidas.`);
  }, [categories, tasks]);

  // ========== FUNÇÕES DE TAREFA ==========

  const addTask = useCallback((text: string, categoryId: string) => {
    if (!text.trim()) {
      console.warn('Descrição da tarefa não pode ser vazia');
      return;
    }

    const category = categories.find(c => c.id === categoryId);
    if (!category) {
      console.warn(`Categoria com ID ${categoryId} não encontrada`);
      return;
    }

    const newTask: Task = {
      id: uuidv4(),
      text: text.trim(),
      completed: false,
      categoryId,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setTasks(prev => [...prev, newTask]);
    console.log(`Tarefa "${text}" adicionada na categoria "${category.name}"`);
  }, [categories]);

  const editTask = useCallback((taskId: string, text: string) => {
    if (!text.trim()) {
      console.warn('Descrição da tarefa não pode ser vazia');
      return;
    }

    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, text: text.trim(), updatedAt: new Date() }
          : task
      )
    );
    
    console.log(`Tarefa "${text}" atualizada`);
  }, []);

  const toggleTask = useCallback((taskId: string) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id === taskId) {
          const updatedTask = { 
            ...task, 
            completed: !task.completed,
            updatedAt: new Date()
          };
          
          const status = updatedTask.completed ? 'concluída' : 'pendente';
          console.log(`Tarefa "${task.text}" marcada como ${status}`);
          
          return updatedTask;
        }
        return task;
      })
    );
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    const taskToDelete = tasks.find(t => t.id === taskId);
    if (!taskToDelete) {
      console.warn(`Tarefa com ID ${taskId} não encontrada`);
      return;
    }

    setTasks(prev => prev.filter(task => task.id !== taskId));
    console.log(`Tarefa "${taskToDelete.text}" excluída`);
  }, [tasks]);

  const deleteAllTasksInCategory = useCallback((categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) {
      console.warn(`Categoria com ID ${categoryId} não encontrada`);
      return;
    }

    const tasksCount = tasks.filter(task => task.categoryId === categoryId).length;
    setTasks(prev => prev.filter(task => task.categoryId !== categoryId));
    
    console.log(`Todas as ${tasksCount} tarefas da categoria "${category.name}" foram removidas`);
  }, [categories, tasks]);

  // ========== GETTERS ==========

  const getTasksByCategory = useCallback((categoryId: string) => {
    return tasks
      .filter(task => task.categoryId === categoryId)
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }, [tasks]);

  const getCategoryById = useCallback((categoryId: string) => {
    return categories.find(c => c.id === categoryId);
  }, [categories]);

  const getTaskById = useCallback((taskId: string) => {
    return tasks.find(t => t.id === taskId);
  }, [tasks]);

  // ========== ESTATÍSTICAS ==========

  const getCategoryStats = useCallback((categoryId: string) => {
    const categoryTasks = tasks.filter(task => task.categoryId === categoryId);
    const total = categoryTasks.length;
    const completed = categoryTasks.filter(task => task.completed).length;
    const pending = total - completed;
    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return { total, completed, pending, completionPercentage };
  }, [tasks]);

  const getGlobalStats = useCallback(() => {
    const totalCategories = categories.length;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;
    const overallCompletion = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    return {
      totalCategories,
      totalTasks,
      completedTasks,
      pendingTasks,
      overallCompletion
    };
  }, [categories, tasks]);

  // ========== PERSISTÊNCIA ==========

  const saveToLocalStorage = useCallback(() => {
    try {
      const data = {
        categories: categories.map(cat => ({
          ...cat,
          createdAt: cat.createdAt.toISOString()
        })),
        tasks: tasks.map(task => ({
          ...task,
          createdAt: task.createdAt.toISOString(),
          updatedAt: task.updatedAt.toISOString()
        }))
      };
      
      localStorage.setItem('taskManagerData', JSON.stringify(data));
      console.log('Dados salvos com sucesso no localStorage');
    } catch (error) {
      console.error('Erro ao salvar dados no localStorage:', error);
    }
  }, [categories, tasks]);

  const loadFromLocalStorage = useCallback(() => {
    try {
      const savedData = localStorage.getItem('taskManagerData');
      if (!savedData) {
        console.log('Nenhum dado salvo encontrado no localStorage');
        return;
      }
      
      const data = JSON.parse(savedData);
      
      setCategories(
        data.categories.map((cat: any) => ({
          ...cat,
          createdAt: new Date(cat.createdAt)
        }))
      );
      
      setTasks(
        data.tasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt)
        }))
      );
      
      console.log('Dados carregados com sucesso do localStorage');
    } catch (error) {
      console.error('Erro ao carregar dados do localStorage:', error);
    }
  }, []);

  const clearAllData = useCallback(() => {
    // Confirmar antes de limpar
    const confirmClear = window.confirm(
      'Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.'
    );
    
    if (!confirmClear) return;

    // Limpar localStorage
    localStorage.removeItem('taskManagerData');
    
    // Resetar para dados padrão
    setCategories(DEFAULT_CATEGORIES);
    setTasks(DEFAULT_TASKS);
    
    console.log('Todos os dados foram limpos e resetados para os valores padrão');
  }, []);

  // ========== FILTROS ==========

  const filterTasks = useCallback((options: {
    categoryId?: string;
    completed?: boolean;
    searchText?: string;
  }) => {
    let filteredTasks = [...tasks];
    
    // Filtrar por categoria
    if (options.categoryId) {
      filteredTasks = filteredTasks.filter(task => task.categoryId === options.categoryId);
    }
    
    // Filtrar por status de conclusão
    if (options.completed !== undefined) {
      filteredTasks = filteredTasks.filter(task => task.completed === options.completed);
    }
    
    // Filtrar por texto de busca
    if (options.searchText && options.searchText.trim()) {
      const searchLower = options.searchText.toLowerCase().trim();
      filteredTasks = filteredTasks.filter(task => 
        task.text.toLowerCase().includes(searchLower)
      );
    }
    
    // Ordenar por data de atualização (mais recentes primeiro)
    return filteredTasks.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }, [tasks]);

  // ========== CONTEXTO ==========

  const contextValue: TaskContextType = {
    // Estados
    categories,
    tasks,
    
    // Ações para Categorias
    addCategory,
    editCategory,
    deleteCategory,
    
    // Ações para Tarefas
    addTask,
    editTask,
    toggleTask,
    deleteTask,
    deleteAllTasksInCategory,
    
    // Getters
    getTasksByCategory,
    getCategoryById,
    getTaskById,
    
    // Estatísticas
    getCategoryStats,
    getGlobalStats,
    
    // Persistência
    saveToLocalStorage,
    loadFromLocalStorage,
    clearAllData,
    
    // Filtros
    filterTasks,
    
    // Cores e ícones disponíveis
    availableColors: AVAILABLE_COLORS,
    availableIcons: AVAILABLE_ICONS
  };

  return (
    <TaskContext.Provider value={contextValue}>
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