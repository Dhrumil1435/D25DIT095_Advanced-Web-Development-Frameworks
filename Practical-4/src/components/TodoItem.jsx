import React, { useState } from 'react';
import { Check, Trash2, Edit2, Calendar, Tag, AlertCircle } from 'lucide-react';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleSave = () => {
    if (editTitle.trim() && editTitle !== todo.title) {
      onEdit(todo.id, { title: editTitle.trim() });
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditTitle(todo.title);
      setIsEditing(false);
    }
  };

  return (
    <div className={`todo-card ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-left">
        <div 
          className="checkbox-custom"
          onClick={() => onToggle(todo.id)}
          title={todo.completed ? "Mark as active" : "Mark as completed"}
        >
          {todo.completed && <Check size={14} />}
        </div>

        <div className="todo-content">
          {isEditing ? (
            <input
              type="text"
              className="edit-input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleSave}
              onKeyDown={handleKeyDown}
              autoFocus
            />
          ) : (
            <div className="todo-title" onDoubleClick={() => setIsEditing(true)}>
              {todo.title}
            </div>
          )}

          <div className="todo-details">
            <span className={`badge badge-${todo.priority}`}>
              {todo.priority}
            </span>
            {todo.category && (
              <span className="badge badge-category">
                <Tag size={10} />
                {todo.category}
              </span>
            )}
            {todo.dueDate && (
              <span className="due-date-text">
                <Calendar size={12} />
                {todo.dueDate}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="todo-actions">
        <button 
          className="icon-btn" 
          onClick={() => setIsEditing(!isEditing)}
          title="Edit Task"
        >
          <Edit2 size={15} />
        </button>
        <button 
          className="icon-btn btn-delete" 
          onClick={() => onDelete(todo.id)}
          title="Delete Task"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
