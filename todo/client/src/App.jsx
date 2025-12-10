import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const App = () => {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState([]);

  // Fetch tasks on load
  useEffect(() => {
    getTodoList();
  }, []);

  const getTodoList = () => {
    axios
      .get("http://localhost:3000/read")
      .then((res) => setTodoList(res.data))
      .catch((err) => console.log("Error fetching tasks:", err));
  };

  const addTodo = () => {
    if (!task) return alert("Please enter a task!");
    axios
      .post("http://localhost:3000/insert", { taskName: task })
      .then(() => {
        setTask("");
        getTodoList();
      })
      .catch((err) => console.log("Error adding task:", err));
  };

  const updateTodo = (id) => {
    const newTask = prompt("Enter updated task:");
    if (!newTask) return;
    axios
      .put("http://localhost:3000/update", { id, newTaskName: newTask })
      .then(() => getTodoList())
      .catch((err) => console.log("Error updating task:", err));
  };

  const deleteTodo = (id) => {
    axios
      .delete(`http://localhost:3000/delete/${id}`)
      .then(() => getTodoList())
      .catch((err) => console.log("Error deleting task:", err));
  };

  return (
    <div className="container">
      <h1>Todo App</h1>

      <div className="add-task">
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTodo}>Add Task</button>
      </div>

      <hr />

      <div className="todo-list">
        {todoList.length === 0 ? (
          <p>No tasks yet. Add some!</p>
        ) : (
          todoList.map((item) => (
            <div key={item._id} className="todo-item">
              <span>{item.taskName}</span>
              <div className="actions">
                <button onClick={() => updateTodo(item._id)}>Update</button>
                <button onClick={() => deleteTodo(item._id)} className="delete">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
  
export default App;
