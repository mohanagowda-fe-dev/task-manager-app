import { useState, useEffect } from 'react';

import Header from './components/Header';

function App() {
 const [task , setTask]= useState("");
 const [tasks , setTasks] = useState([]);
 const [editIndex, setEditIndex] = useState(null);
const [editText, setEditText] = useState("");

 const addTask = () =>{

  if(task.trim() === "")
    return ;
  
  setTasks([...tasks, {text: task, completed: false}]);

  setTask("");

 }

 const deleteTask =(id)=>{
 setTasks(tasks.filter((_, index)=>index!==id));
 }

 const toggleComplete = (index) =>{
  const updatedTasks = tasks.map((t, i)=>
    i=== index ? {...t, completed:!t.completed}: t
  );
   setTasks(updatedTasks);
  console.log(updatedTasks);
 }

 const startEdit = (index, text) => {
  setEditIndex(index);
  console.log(text);
  setEditText(text);
};


 const saveEdit = (index) => {
  const updatedTasks = tasks.map((t, i) =>
    i === index ? { ...t, text: editText } : t
  );
  setTasks(updatedTasks);
  setEditIndex(null);
  setEditText("");
};

 const cancelEdit =()=>{
   setEditIndex(null);
   setEditText("");
 }

 console.log(tasks);

  return (
   
      <div>
        <Header title={ "My Task Day App"}/>

        <input type ="text"  placeholder="Enter task"   value ={task} onChange = {(e)=>setTask(e.target.value)}/>
        <button onClick={addTask}>Add Task</button>

        <ul>
          {Array.isArray(tasks) && tasks.map((t, index)=>(
            <li key={index} style={{ marginBottom: "8px" }}>
  <input
    type="checkbox"
    checked={t.completed}
    onChange={() => toggleComplete(index)}
  />

  {editIndex === index ? (
    <>
      <input
        type="text"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        style={{ marginLeft: "8px" }}
      />

      <button onClick={() => saveEdit(index)}>Save</button>
      <button onClick={cancelEdit}>Cancel</button>
    </>
  ) : (
    <>
      <span
        style={{
          marginLeft: "8px",
          textDecoration: t.completed ? "line-through" : "none"
        }}
      >
        {t.text}
      </span>

      <button
        style={{ marginLeft: "10px" }}
        onClick={() => startEdit(index, t.text)}
      >
        Edit
      </button>

      <button
        style={{ marginLeft: "6px" }}
        onClick={() => deleteTask(index)}
      >
        Delete
      </button>
    </>
  )}
    </li>
          ))}
        </ul>
        </div>
  )
}

export default App
