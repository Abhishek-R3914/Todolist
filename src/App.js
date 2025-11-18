import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [toDos, setTodos] = useState([]);
  const [toDo, setTodo] = useState('');
  const [filter, setFilter] = useState('all'); // all, completed, pending
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  // Load todos from localStorage on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('todos')) || [];
    setTodos(stored);
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(toDos));
  }, [toDos]);

  const addTodo = () => {
    if (toDo.trim() === '') return;
    setTodos([...toDos, { id: Date.now(), text: toDo, status: false }]);
    setTodo('');
  };

  const toggleStatus = (id) => {
    setTodos(
      toDos.map((todo) =>
        todo.id === id ? { ...todo, status: !todo.status } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(toDos.filter((todo) => todo.id !== id));
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = (id) => {
    setTodos(
      toDos.map((todo) => (todo.id === id ? { ...todo, text: editingText } : todo))
    );
    setEditingId(null);
    setEditingText('');
  };

  const filteredTodos = toDos.filter((todo) => {
    if (filter === 'completed') return todo.status;
    if (filter === 'pending') return !todo.status;
    return true;
  });

  return (
    <div className="app">
      <div className="mainHeading">
        <h1>ToDo List</h1>
      </div>
      <div className="subHeading">
        <br />
        <h2>Whoop, it's {days[new Date().getDay()]} 🌝 ☕ </h2>
      </div>
      <br />

      {/* Input */}
      <div className="input">
        <input
          value={toDo}
          onChange={(e) => setTodo(e.target.value)}
          type="text"
          placeholder="🖊️ Add item..."
        />
        <i onClick={addTodo} className="fas fa-plus"></i>
      </div>

      {/* Filters */}
      <div className="filters">
        <button onClick={() => setFilter('all')} className={filter==='all'?'active':''}>All</button>
        <button onClick={() => setFilter('completed')} className={filter==='completed'?'active':''}>Completed</button>
        <button onClick={() => setFilter('pending')} className={filter==='pending'?'active':''}>Pending</button>
      </div>

      {/* Todos List */}
      <div className="todos">
        {filteredTodos.map((todo) => (
          <div className="todo" key={todo.id}>
            <div className="left">
              <input
                type="checkbox"
                checked={todo.status}
                onChange={() => toggleStatus(todo.id)}
              />

              {editingId === todo.id ? (
                <input
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
              ) : (
                <p style={{ textDecoration: todo.status ? "line-through" : "none" }}>
                  {todo.text}
                </p>
              )}
            </div>

            <div className="right">
              {editingId === todo.id ? (
                <i onClick={() => saveEdit(todo.id)} className="fas fa-save"></i>
              ) : (
                <i onClick={() => startEdit(todo.id, todo.text)} className="fas fa-edit"></i>
              )}
              <i onClick={() => deleteTodo(todo.id)} className="fas fa-times"></i>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
