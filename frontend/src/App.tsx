import React from 'react';
import { TaskProvider } from './context/TaskContext';
import AddCategory from './components/AddCategory';
import CategoryList from './components/CategoryList';
import './App.css';

const App: React.FC = () => {
  return (
    <TaskProvider>
      <div className="app">
        <header className="header">
          <div className="container">
            <h1 className="app-title">📋 Gerenciador de Tarefas por Categoria</h1>
            <p className="app-subtitle">Organize suas atividades de forma estruturada e intuitiva</p>
          </div>
        </header>

        <main className="main-content">
          <div className="container">
            <div className="app-card">
              <AddCategory />
              <hr className="divider" />
              <CategoryList />
            </div>
          </div>
        </main>

        <footer className="footer">
          <div className="container">
            <p>React Context • Laboratório de Desenvolvimento Web • Prova 3</p>
            <div className="stats">
              <span>✨ Organize • 📝 Planeje • ✅ Conclua</span>
            </div>
          </div>
        </footer>
      </div>
    </TaskProvider>
  );
};

export default App;