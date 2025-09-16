import React from 'react'
import { type Todo, useTodoStore } from '../store/todoStore'

interface TodoItemProps {
  todo: Todo
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const { deleteTodo, toggleTodo } = useTodoStore()

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Add haptic feedback on mobile devices
    if ('vibrate' in navigator) {
      navigator.vibrate(50)
    }
    
    deleteTodo(todo.id)
  }

  const handleToggle = () => {
    // Add subtle haptic feedback for toggle
    if ('vibrate' in navigator) {
      navigator.vibrate(30)
    }
    
    toggleTodo(todo.id)
  }

  // Handle touch interactions for better mobile UX
  const handleTouchStart = (e: React.TouchEvent) => {
    // Prevent iOS double-tap zoom on todo items
    if (e.touches.length > 1) {
      e.preventDefault()
    }
  }

  return (
    <div 
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      onTouchStart={handleTouchStart}
    >
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="todo-checkbox"
          aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <span className={`todo-text ${todo.completed ? 'line-through' : ''}`}>
          {todo.text}
        </span>
      </div>
      <div className="todo-actions">
        <button
          onClick={handleDelete}
          className="delete-btn"
          aria-label={`Delete "${todo.text}"`}
          type="button"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

export default TodoItem