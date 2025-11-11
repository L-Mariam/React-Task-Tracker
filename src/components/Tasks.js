import { useState } from 'react'
import Task  from './Task'

const Tasks = ({ tasks, deleteTask, toggleReminder }) => {
   
  return (
    <>
     {tasks.map((task) => (
      <Task 
      key={task.id} 
      task ={task} 
      deleteTask={deleteTask} 
      toggleReminder={toggleReminder}/>
     ))}
    </>
  )
}

export default Tasks

//       {tasks.map(
            // (tasks) => (
            //       <p key={tasks.id}> {tasks.text}</p>
            // )
            // )}
