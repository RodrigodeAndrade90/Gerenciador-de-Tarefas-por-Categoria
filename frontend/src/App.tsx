import React from 'react';
import { TaskProvider } from './context/TaskContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import CategoryList from './components/CategoryList';
import './App.css';

const App: React.FC = () => {
  return (
    <TaskProvider>
      <div className="app">
        <Header />
        
        <main className="main-content">
          <div className="container">
            <div className="dashboard-grid">
              <Sidebar />
              
              <div className="content-area">
                <div className="welcome-card">
                  <div className="welcome-content">
                    <h2 className="welcome-title">Bem-vindo ao TaskFlow Pro</h2>
                    <p className="welcome-subtitle">
                      Organize suas tarefas com eficiência usando nosso sistema de categorias inteligente.
                      Adicione, organize e acompanhe seu progresso em tempo real.
                    </p>
                    <div style={{ 
                      display: 'flex', 
                      gap: '1rem',
                      marginTop: '1.5rem'
                    }}>
                      <div style={{
                        background: 'rgba(255, 255, 255, 0.2)',
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius)',
                        fontSize: '0.875rem'
                      }}>
                        <div style={{ fontWeight: 600 }}>💡 Dica Rápida</div>
                        <div style={{ opacity: 0.9 }}>
                          Crie categorias específicas para diferentes áreas da sua vida
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="categories-section">
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    marginBottom: '1.5rem'
                  }}>
                    <h2 style={{
                      fontSize: '1.5rem',
                      fontWeight: 600,
                      color: 'var(--gray-900)'
                    }}>
                      Suas Categorias
                    </h2>
                    <div style={{
                      fontSize: '0.875rem',
                      color: 'var(--gray-500)',
                      background: 'var(--gray-100)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: 'var(--radius)',
                      fontWeight: 500
                    }}>
                      Atualizado agora
                    </div>
                  </div>
                  
                  <CategoryList />
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-text">
                <p>TaskFlow Pro © 2024 • React Context API • Desenvolvimento Web</p>
                <p style={{ marginTop: '0.25rem', fontSize: '0.75rem' }}>
                  Gerenciador de Tarefas por Categoria • Prova 3
                </p>
              </div>
              <div className="footer-stats">
                <div className="footer-stat">
                  <span>⚡</span>
                  <span>Performance Otimizada</span>
                </div>
                <div className="footer-stat">
                  <span>🔒</span>
                  <span>Dados Locais</span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </TaskProvider>
  );
};

export default App;