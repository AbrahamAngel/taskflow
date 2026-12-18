import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import '../App.css';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      if (err.response?.status === 401) { localStorage.clear(); navigate('/login'); }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await API.put(`/tasks/${editingId}`, { title, description, priority });
        setEditingId(null);
      } else {
        await API.post('/tasks', { title, description, priority });
      }
      setTitle(''); setDescription(''); setPriority('medium');
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving task');
    }
  };

  const deleteTask = async (id) => {
    if (window.confirm('Delete this task?')) { await API.delete(`/tasks/${id}`); fetchTasks(); }
  };

  const updateStatus = async (id, status) => { await API.put(`/tasks/${id}`, { status }); fetchTasks(); };

  const startEdit = (task) => { setEditingId(task._id); setTitle(task.title); setDescription(task.description); setPriority(task.priority); };

  const logout = () => { localStorage.clear(); navigate('/login'); };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>TaskFlow — Welcome, {user.name}</h2>
        <button onClick={logout} className="btn-logout">Logout</button>
      </div>

      <div className="task-form">
        <h3>{editingId ? 'Edit Task' : 'Add New Task'}</h3>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Task title" value={title}
            onChange={(e) => setTitle(e.target.value)} required />
          <textarea placeholder="Description (optional)" value={description}
            onChange={(e) => setDescription(e.target.value)} />
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          <div className="form-actions">
            <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Add Task'}</button>
            {editingId && <button type="button" className="btn-cancel"
              onClick={() => { setEditingId(null); setTitle(''); setDescription(''); }}>Cancel</button>}
          </div>
        </form>
      </div>

      {tasks.length === 0 ? (
        <p className="empty-state">No tasks yet. Add one above!</p>
      ) : (
        tasks.map((task) => (
          <div key={task._id} className={`task-card ${task.status}`}>
            <div className="task-header">
              <h4>{task.title}</h4>
              <span className={`priority-badge ${task.priority}`}>{task.priority}</span>
            </div>
            {task.description && <p className="task-desc">{task.description}</p>}
            <div className="task-actions">
              <select value={task.status} onChange={(e) => updateStatus(task._id, e.target.value)}>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
              <button onClick={() => startEdit(task)} className="btn-edit">Edit</button>
              <button onClick={() => deleteTask(task._id)} className="btn-delete">Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;