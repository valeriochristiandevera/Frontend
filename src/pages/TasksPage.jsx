import { useState } from "react";

function TasksPage() {
  const [taskName, setTaskName] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, name: "Set up project", done: true },
    { id: 2, name: "Create pages", done: false },
  ]);

  const addTask = () => {
    const trimmed = taskName.trim();
    if (!trimmed) {
      return;
    }

    setTasks((prev) => [...prev, { id: Date.now(), name: trimmed, done: false }]);
    setTaskName("");
  };

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  };

  const removeTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <section className="panel">
      <h1 className="page-title">Tasks</h1>
      <div className="task-row">
        <input
          className="input"
          type="text"
          value={taskName}
          onChange={(event) => setTaskName(event.target.value)}
          placeholder="Add a task"
        />
        <button className="btn" type="button" onClick={addTask}>
          Add
        </button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li className={`task-item ${task.done ? "done" : ""}`} key={task.id}>
            <span className="task-name">{task.name}</span>
            <div className="task-actions">
              <button className="btn secondary" type="button" onClick={() => toggleTask(task.id)}>
                {task.done ? "Undo" : "Done"}
              </button>
              <button className="btn danger" type="button" onClick={() => removeTask(task.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TasksPage;
