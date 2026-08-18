import React, { useState } from 'react';
import { Plus, Tag, Flag, Calendar } from 'lucide-react';

export default function TodoForm({ onAddTodo }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('Work');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTodo({
      id: Date.now().toString(),
      title: title.trim(),
      completed: false,
      priority,
      category,
      dueDate,
      createdAt: new Date().toISOString()
    });

    setTitle('');
    setDueDate('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-main-input">
        <input
          type="text"
          className="input-field"
          placeholder="What needs to be done today?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" className="btn-add">
          <Plus size={18} />
          <span>Add Task</span>
        </button>
      </div>

      <div className="form-options">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Flag size={14} style={{ color: 'var(--text-muted)' }} />
          <select 
            className="select-input"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Tag size={14} style={{ color: 'var(--text-muted)' }} />
          <select 
            className="select-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Academic">Academic</option>
            <option value="General">General</option>
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Calendar size={14} style={{ color: 'var(--text-muted)' }} />
          <input
            type="date"
            className="date-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>
    </form>
  );
}
