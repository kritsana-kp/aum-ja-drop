import React from 'react'
import { useTodoStore } from '../store/todoStore'
import TodoItem from './TodoItem'
import AddTodo from './AddTodo'

const TodoList: React.FC = () => {
  const { todos, clearCompleted } = useTodoStore()

  const completedCount = todos.filter(todo => todo.completed).length
  const totalCount = todos.length

  const handleClearCompleted = () => {
    clearCompleted()
  }

  return (
    <div className="todo-list-container">
      <div className="todo-header">
        <h1>📝 Todo List</h1>
        <div className="todo-stats">
          <span className="todo-count">
            {totalCount - completedCount} เหลือ / {totalCount} ทั้งหมด
          </span>
          {completedCount > 0 && (
            <button
              onClick={handleClearCompleted}
              className="clear-completed-btn"
            >
              ลบรายการที่เสร็จแล้ว ({completedCount})
            </button>
          )}
        </div>
      </div>

      <AddTodo />

      <div className="todo-items">
        {todos.length === 0 ? (
          <div className="empty-state">
            <p>ยังไม่มีรายการ Todo</p>
            <p>เริ่มต้นโดยการเพิ่มรายการใหม่ด้านบน</p>
          </div>
        ) : (
          <div className="todo-list">
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default TodoList