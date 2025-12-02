import React from 'react';
import { Task } from '../context/TaskContext';
import { useTasks } from '../context/TaskContext';

interface TaskListProps {
  tasks: Task[];
  categoryName: string;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, categoryName }) => {
  const { toggleTask, deleteTask } = useTasks();

  const completedTasks = tasks.filter(task => task.completed);
  const pendingTasks = tasks.filter(task => !task.completed);

  return (
    <div className="task-list">
      {pendingTasks.length > 0 && (
        <div className="tasks-section">
          <h4>Tarefas Pendentes ({pendingTasks.length})</h4>
          <ul className="tasks">
            {pendingTasks.map((task) => (
              <li key={task.id} className="task-item">
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="task-checkbox"
                  />
                  <span className="task-text">{task.text}</span>
                </label>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="btn btn-danger btn-xs"
                  aria-label={`Excluir tarefa ${task.text}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {completedTasks.length > 0 && (
        <div className="tasks-section completed">
          <h4>Tarefas Concluídas ({completedTasks.length})</h4>
          <ul className="tasks">
            {completedTasks.map((task) => (
              <li key={task.id} className="task-item completed">
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="task-checkbox"
                  />
                  <span className="task-text completed">{task.text}</span>
                </label>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="btn btn-danger btn-xs"
                  aria-label={`Excluir tarefa ${task.text}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TaskList;