import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./components/About";
import Tasks from "./components/Tasks";
import AddTask from "./components/AddTask";
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import React from 'react';

function App() {
  const [showAddTask, setShowAddTask] = useState(false);

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const getTasks = async () => {
      const tasksFromServer = await fetchTasks();
      setTasks(tasksFromServer);
    };
    getTasks();
  }, []); // dependency array

  // Fetch Tasks
  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/tasks");
    const data = await res.json();

    return data;
  };

  // Fetch Task
  const fetchTask = async (id) => {
    const res = await fetch(`http://localhost:5000/tasks/${id}`);
    const data = await res.json();

    return data;
  };

  // Add Task
  const addTask = async (task) => {
    const res = await fetch(`http://localhost:5000/tasks`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(task),
    });

    const data = await res.json();

    setTasks([...tasks, data]);

    // console.log(task);
    // const id = Math.floor(Math.random() * 10000) + 1
    // const newTask = { id, ...task }
    // setTasks( [newTask, ...tasks])
  };

  // Delete Task
  const deleteTask = async (id) => {
    // console.log('delete', id)
    await fetch(`http://localhost:5000/tasks/${id}`, {
      method: "DELETE",
    });
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Toggle Reminder - For the matching one (task.id === id), it creates a new object with reminder flipped.
  const toggleReminder = async (id) => {
    const taskToToggle = await fetchTask(id);
    const updateTask = { ...taskToToggle, reminder: !taskToToggle.reminder };

    const res = await fetch(`http://localhost:5000/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-type": "applcation/json",
      },
      body: JSON.stringify(updateTask),
    });

    const data = await res.json();

    setTasks(
      tasks.map(
        (task) => (task.id === id ? { ...task, reminder: data.reminder } : task)
        // task.reminder ? task.reminder = false : task.reminder = true
      )
    );
  };

  return (
    <Router>
      <div className="container">
        <Header
          title={"Task Tracker"}
          showAddTask={() => setShowAddTask(!showAddTask)}
          showAdd={showAddTask}
        />
  
           <Routes>
            <Route path='/' exact element={
              <>
      {showAddTask && <AddTask addTask={addTask} />}
        {tasks.length > 0 ? (
          <Tasks
            tasks={tasks}
            deleteTask={deleteTask}
            toggleReminder={toggleReminder}
          />
        ) : (
          "No Tasks Added Yet!"
        )}
              </>
            } />
        <Route path='/about' element={<About />} />
           </Routes>
        <Footer />
      </div>
    </Router>
  );
}

// class App extends React.Component {
// const name ='Brad'
// const sum = 5 + 6
// const x = true
//   render(){
//         <h2> Hello {name}</h2>
//   <h3> 5 + 6 = {sum} </h3>
//   <h4> Hello {x ? 'Yes' : 'No'}</h4>
//   }
// }

export default App;
