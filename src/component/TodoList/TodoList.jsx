import React, { useState } from 'react'
import Todo from '../Todo/Todo'

export default function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'todo item 1', completed: false },
    { id: 2, text: 'todo item 2', completed: false }
  ])
  

  const [inputValue, setInputValue] = useState('')

  const hadelDelete = (id) => {
    const UpdatedTodo = todos.filter(todo => todo.id !== id)
    setTodos(UpdatedTodo)
  }

 
  const handleAddTodo = () => {
    if (inputValue.trim() !== '') {
      const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false
      }
      setTodos([...todos, newTodo])
      setInputValue('') 
    }
  }

  return (
    <div className="todo-app">
      <div className="input-group">
        <input 
          type="text" 
          placeholder="Add a new task..." 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button className="add-btn" onClick={handleAddTodo}>Add</button>
      </div>
      
      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <Todo key={todo.id} onDelete={hadelDelete} todo={todo} />
        ))}
      </ul>
    </div>
  )
}