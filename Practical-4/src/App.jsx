import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import TodoFilters from './components/TodoFilters';

const INITIAL_TODOS = [
  {
    id: '1',
    title: 'Complete Practical 1: Portfolio Web Application',
    completed: true,
    priority: 'high',
    category: 'Academic',
    dueDate: '2026-08-01',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Implement Practical 4: React Todo List App with Glassmorphism UI',
    completed: false,
    priority: 'high',
    category: 'Academic',
    dueDate: '2026-08-05',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Organize AWDF Practicals directory structure & push to GitHub',
    completed: false,
    priority: 'medium',
    category: 'Work',
    dueDate: '2026-08-06',
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    title: 'Review React State Management & Hooks Documentation',
    completed: false,
    priority: 'low',
    category: 'General',
    dueDate: '2026-08-10',
    createdAt: new Date().toISOString()
  }
];

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('practical_4_todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse local storage todos', e);
      }
    }
    return INITIAL_TODOS;
  });

  const [filter, setFilter] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('practical_4_todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (newTodo) => {
    setTodos([newTodo, ...todos]);
  };

  const handleToggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const handleEditTodo = (id, updatedFields) => {
    setTodos(todos.map(t => t.id === id ? { ...t, ...updatedFields } : t));
  };

  const handleClearCompleted = () => {
    setTodos(todos.filter(t => !t.completed));
  };

  // Categories list
  const categories = Array.from(new Set(todos.map(t => t.category).filter(Boolean)));

  // Filtered todos calculation
  const filteredTodos = todos.filter(todo => {
    const matchesFilter = 
      filter === 'all' ? true :
      filter === 'active' ? !todo.completed :
      todo.completed;

    const matchesCategory = 
      selectedCategory === 'All' ? true : todo.category === selectedCategory;

    const matchesSearch = 
      todo.title.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesCategory && matchesSearch;
  });

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="app-container">
      <Header 
        total={todos.length} 
        completed={completedCount} 
        onClearCompleted={handleClearCompleted}
      />

      <TodoForm onAddTodo={handleAddTodo} />

      <TodoFilters 
        filter={filter}
        setFilter={setFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categories}
      />

      <div className="todo-list">
        {filteredTodos.length > 0 ? (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
              onEdit={handleEditTodo}
            />
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No tasks found</h3>
            <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {searchQuery ? 'Try matching a different keyword' : 'Add a new task to get started!'}
            </p>
          </div>
        )}
      </div>

      <div className="footer-actions">
        <span>{filteredTodos.length} task{filteredTodos.length !== 1 ? 's' : ''} showing</span>
        <span>Dhrumil Rana • ID: D25DIT095</span>
      </div>
    </div>
  );
}
