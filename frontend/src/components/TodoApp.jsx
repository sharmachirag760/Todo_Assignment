import React, { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_BASE || "http://localhost:4000"

export default function TodoApp(){
  const [todos, setTodos] = useState([])
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(()=> { fetchTodos() }, [])

  async function fetchTodos(){
    setLoading(true)
    try{
      const res = await fetch(`${API}/api/todos`)
      const data = await res.json()
      setTodos(data)
    }catch(e){
      console.error(e)
      alert("Could not fetch todos from backend.")
    }finally{ setLoading(false) }
  }

  async function addTodo(e){
    e.preventDefault()
    if(!text.trim()) return
    const payload = { text: text.trim() }
    const res = await fetch(`${API}/api/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
    const saved = await res.json()
    setTodos(prev => [...prev, saved])
    setText("")
  }

  async function toggleTodo(id){
    const res = await fetch(`${API}/api/todos/`+id, { method: "PATCH" })
    const updated = await res.json()
    setTodos(prev => prev.map(t => t.id === updated.id ? updated : t))
  }

  async function deleteTodo(id){
    await fetch(`${API}/api/todos/`+id, { method: "DELETE" })
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="todo-wrapper">
      <form onSubmit={addTodo} className="todo-form">
        <input placeholder="Enter todo..." value={text} onChange={e=>setText(e.target.value)} />
        <button type="submit">Add</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <ul className="todo-list">
          {todos.length === 0 && <li className="empty">No todos yet</li>}
          {todos.map(t => (
            <li key={t.id} className={t.completed ? 'done' : ''}>
              <label>
                <input type="checkbox" checked={t.completed} onChange={()=>toggleTodo(t.id)} />
                <span>{t.text}</span>
              </label>
              <button className="del" onClick={()=>deleteTodo(t.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
