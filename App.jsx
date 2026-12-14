
import { useState, useEffect } from 'react';
import API from './api';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Get tasks from MongoDB
  const fetchTasks = async () => {
    try {
      const response = await API.get('/');
      setTasks(response.data);
      setError('');
    } catch (err) {
      setError('Unable to load tasks. Please check the backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async () => {
    if (!task.trim()) return;

    try {
      const response = await API.post('/', {
        title: task.trim()
      });

      setTasks([response.data, ...tasks]);
      setTask('');
      setError('');
    } catch (err) {
      setError('Unable to add task.');
    }
  };

  // Complete or undo task
  const toggleTask = async (id, completed) => {
    try {
      const response = await API.put('/' + id, {
        completed: !completed
      });

      setTasks(tasks.map(item =>
        item._id === id ? response.data : item
      ));
      setError('');
    } catch (err) {
      setError('Unable to update task.');
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await API.delete('/' + id);

      setTasks(tasks.filter(item => item._id !== id));
      setError('');
    } catch (err) {
      setError('Unable to delete task.');
    }
  };

  const filteredTasks = tasks.filter(item => {
    if (filter === 'Completed') return item.completed;
    if (filter === 'Pending') return !item.completed;
    return true;
  });

  return (
    <div className="app">
      <header>
        <h1>Student Task Manager</h1>
        <p>Organize your studies. Achieve your goals.</p>
      </header>

      <main>
        <div className="task-input">
          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
          />
          <button onClick={addTask}>Add Task</button>
        </div>

        {error && <p className="empty">{error}</p>}

        <div className="stats">
          <div>Total Tasks: {tasks.length}</div>
          <div>
            Completed: {tasks.filter(t => t.completed).length}
          </div>
          <div>
            Pending: {tasks.filter(t => !t.completed).length}
          </div>
        </div>

        <div className="filters">
          {['All', 'Pending', 'Completed'].map(option => (
            <button
              key={option}
              className={filter === option ? 'active' : ''}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="task-list">
          {loading ? (
            <p className="empty">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="empty">No tasks found. Add your first task!</p>
          ) : (
            filteredTasks.map(item => (
              <div className="task-item" key={item._id}>
                <span className={item.completed ? 'done' : ''}>
                  {item.title}
                </span>

                <div>
                  <button
                    onClick={() => toggleTask(item._id, item.completed)}
                  >
                    {item.completed ? 'Undo' : 'Complete'}
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteTask(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

