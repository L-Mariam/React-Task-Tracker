import { useState } from 'react'

const AddTask = ({addTask}) => {
  const [text, setText] = useState('')
  const [day, setDay] = useState('')
  const [reminder, setReminder] = useState('')
  
  const submitTask = (e) => {
     e.preventDefault() // prevent leading to a different page on default

     if(!text){
      alert('Please add task!')
      return
     }

     // pass task object to addTask function
     addTask({text, day, reminder})

     // reset inputs
     setText('')
     setDay('')
     setReminder(false)
  }
  return (
    <form className="add-form" onSubmit={submitTask}>
      <div className="form-control">
        <label> Task </label>
        <input 
        type="text" 
        placeholder="Add Task" 
        value = {text} // text from the state
        onChange = {(e) => setText(e.target.value)}
        />
      </div>

      <div className="form-control">
        <label> Date & Time </label>
        <input 
        type="text" 
        placeholder="Add Date & Time"
        value = {day} 
        onChange = {(e) => setDay(e.target.value)} 
        />
      </div>

      <div className="form-control form-control-check">
        <label> Set Reminder </label>
        <input 
        type="checkbox" 
        checked={reminder}
        onChange = {(e) => setReminder(e.currentTarget.checked)} 
        />
        </div>
        
        <button type='Submit' className='btn btn-block'> Save Task </button>
    </form>
  );
};

export default AddTask;
