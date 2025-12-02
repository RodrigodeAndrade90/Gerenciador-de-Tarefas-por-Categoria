import React from 'react';
import { useTasks } from '../context/TaskContext';

const Header: React.FC = () => {
  const { getGlobalStats } = useTasks();
  const stats = getGlobalStats();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">
              ✓
            </div>
            <div className="logo-text">
              <h1 className="app-title">TaskFlow Pro</h1>
              <p className="app-subtitle">Gerenciamento Inteligente de Tarefas</p>
            </div>
          </div>
          
          <div className="header-stats">
            <div className="stats-grid" style={{ display: 'flex', gap: '1rem' }}>
              <div className="stat-card" style={{ padding: '0.75rem 1rem' }}>
                <div className="stat-value" style={{ fontSize: '1.25rem' }}>
                  {stats.totalCategories}
                </div>
                <div className="stat-label">Categorias</div>
              </div>
              <div className="stat-card" style={{ padding: '0.75rem 1rem' }}>
                <div className="stat-value" style={{ fontSize: '1.25rem' }}>
                  {stats.totalTasks}
                </div>
                <div className="stat-label">Tarefas</div>
              </div>
              <div className="stat-card" style={{ padding: '0.75rem 1rem' }}>
                <div className="stat-value" style={{ fontSize: '1.25rem' }}>
                  {stats.overallCompletion}%
                </div>
                <div className="stat-label">Concluído</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;