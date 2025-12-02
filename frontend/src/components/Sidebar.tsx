import React from 'react';
import { useTasks } from '../context/TaskContext';
import AddCategory from './AddCategory';

const Sidebar: React.FC = () => {
  const { getGlobalStats, categories, availableColors, availableIcons } = useTasks();
  const stats = getGlobalStats();

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h3 className="sidebar-title">
          <span>📊</span>
          Visão Geral
        </h3>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{stats.totalTasks}</div>
            <div className="stat-label">Total de Tarefas</div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${stats.overallCompletion}%` }}
              />
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-value">{stats.completedTasks}</div>
            <div className="stat-label">Tarefas Concluídas</div>
            <div className="stat-change positive">
              <span>↑</span>
              <span>{stats.overallCompletion}%</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-value">{stats.pendingTasks}</div>
            <div className="stat-label">Tarefas Pendentes</div>
            <div className="stat-change negative">
              <span>↓</span>
              <span>{100 - stats.overallCompletion}%</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-value">{stats.totalCategories}</div>
            <div className="stat-label">Categorias Ativas</div>
          </div>
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">
          <span>🏷️</span>
          Categorias ({categories.length})
        </h3>
        <div className="category-list">
          {categories.map(category => {
            const categoryTasks = useTasks().getTasksByCategory(category.id);
            const completedTasks = categoryTasks.filter(task => task.completed).length;
            
            return (
              <div 
                key={category.id} 
                className="task-item"
                style={{ 
                  marginBottom: '0.5rem',
                  padding: '0.75rem',
                  borderLeft: `4px solid ${category.color}`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className="category-icon" style={{ 
                    width: '24px', 
                    height: '24px',
                    fontSize: '14px',
                    background: category.color,
                    color: 'white'
                  }}>
                    {category.icon}
                  </span>
                  <span style={{ flex: 1, fontWeight: 500 }}>{category.name}</span>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    color: 'var(--gray-500)',
                    fontWeight: 500
                  }}>
                    {completedTasks}/{categoryTasks.length}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">
          <span>🎨</span>
          Nova Categoria
        </h3>
        <AddCategory />
      </div>

      <div className="sidebar-section">
        <div className="color-palette">
          <h3 className="sidebar-title">
            <span>🌈</span>
            Paleta de Cores
          </h3>
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '0.5rem',
            marginTop: '0.5rem'
          }}>
            {availableColors.slice(0, 10).map((color, index) => (
              <div 
                key={index}
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '6px',
                  background: color,
                  cursor: 'pointer',
                  transition: 'transform 0.2s',
                  border: '2px solid white',
                  boxShadow: 'var(--shadow-sm)'
                }}
                title={color}
                onClick={() => console.log('Color selected:', color)}
              />
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;