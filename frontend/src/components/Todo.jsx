// src/components/Todo.jsx
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../todo.css'

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:3000/todos", {
        withCredentials: true,
      });
      setTodos(res.data);
    } catch (err) {
      console.error("Error fetching todos:", err);
      navigate("/login");
    }
  };

  const addTodo = async () => {
    if (!newTask.trim()) return;
    try {
      await axios.post(
        "http://localhost:3000/todos",
        { title: newTask },
        { withCredentials: true }
      );
      fetchTodos(); // refresh list
      setNewTask("");
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  const toggleComplete = async (id) => {
    try {
      await axios.patch(
        `http://localhost:3000/todos/${id}/toggle`,
        {},
        { withCredentials: true }
      );
      fetchTodos(); // refresh list
    } catch (err) {
      console.error("Error toggling complete:", err);
    }
  };

  const startEditing = (id, title) => {
    setEditingId(id);
    setEditingTitle(title);
  };

  const saveEdit = async (id) => {
    try {
      await axios.put(
        `http://localhost:3000/todos/${id}`,
        { title: editingTitle },
        { withCredentials: true }
      );
      setEditingId(null);
      setEditingTitle("");
      fetchTodos(); // refresh list after update
    } catch (err) {
      console.error("Error saving todo:", err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/todos/${id}`, {
        withCredentials: true,
      });
      fetchTodos(); // refresh list
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  const logout = () => {
          localStorage.setItem("isAuthenticated", "false");
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Todos</h1>
      <button onClick={logout}>Logout</button>

      <div style={{ margin: "10px 0" }}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="New task..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id} style={{ marginBottom: "10px" }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo._id)}
            />

            {editingId === todo._id ? (
              <>
                <input
                  type="text"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                />
                <button onClick={() => saveEdit(todo._id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span
                  style={{
                    marginLeft: "8px",
                    textDecoration: todo.completed ? "line-through" : "none",
                  }}
                >
                  {todo.title}
                </span>
                <button onClick={() => startEditing(todo._id, todo.title)}>
                  Edit
                </button>
              </>
            )}

            <button onClick={() => deleteTodo(todo._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
