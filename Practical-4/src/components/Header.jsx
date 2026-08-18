import React from 'react';
import { CheckSquare, Sparkles } from 'lucide-react';

export default function Header({ total, completed, onClearCompleted }) {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <header className="app-header">
      <div className="header-top">
        <div className="brand">
          <div className="brand-icon">
            <CheckSquare size={24} />
          </div>
          <div>
            <h1 className="brand-title">TaskMaster</h1>
            <p className="brand-subtitle">Practical 4 • Advanced Todo Workspace</p>
          </div>
        </div>

        {total > 0 && completed > 0 && (
          <button className="btn-clear" onClick={onClearCompleted}>
            Clear Completed ({completed})
          </button>
        )}
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span>Completion Progress ({completed}/{total})</span>
          <span>{percent}%</span>
        </div>
        <div className="progress-bar-bg">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${percent}%` }}
          ></div>
        </div>
      </div>
    </header>
  );
}
