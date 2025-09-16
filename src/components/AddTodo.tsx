import React, { useState } from 'react'
import { useTodoStore } from '../store/todoStore'

const AddTodo: React.FC = () => {
  const [inputValue, setInputValue] = useState('')
  const addTodo = useTodoStore((state) => state.addTodo)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (inputValue.trim()) {
      addTodo(inputValue)
      setInputValue('')
      
      // Auto-blur input on mobile after submission
      if (window.innerWidth <= 640) {
        const input = e.currentTarget.querySelector('input')
        input?.blur()
      }
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      handleSubmit(e as any)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="add-todo-form">
      <div className="add-todo-container">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="เพิ่มรายการใหม่..."
          className="add-todo-input"
          maxLength={100}
          autoComplete="off"
          spellCheck="false"
        />
        <button
          type="submit"
          className="add-todo-btn"
          disabled={!inputValue.trim()}
        >
          เพิ่ม
        </button>
      </div>
    </form>
  )
}

export default AddTodo