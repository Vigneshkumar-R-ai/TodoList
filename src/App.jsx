
import { useState,useEffect } from "react";
import './App.css'
function App()
{
  const[task,setTask]=useState("");
  const[list,setList]=useState(()=>{
    const saved=JSON.parse(localStorage.getItem("list"))
    return Array.isArray(saved) ? saved : []
  });
  useEffect(()=>{
    localStorage.setItem("list",JSON.stringify(list))
  },[list])
  const[editId,setEditId]=useState(null);
  const[editText,setEditText]=useState("");
  const addtask =()=>{
    if(task.trim()==="")return;
    setList([...list,{id:Date.now(),text:task}])
    setTask("");
  }
  const deletetask =(id)=>{
    setList(list.filter((item)=>item.id !== id))
  }
  const edittask =(item)=>{
    setEditId(item.id);
    setEditText(item.text);
  }
  const savetask =(id)=>{
    setList(
      list.map((item)=>
      item.id === id ? {...item,text:editText} : item
      )
    )
    setEditId(null)
  }
  const clearall =()=>{
    setList([]);
  }
  return(
    <>
    <center>
      <h1 style={{fontWeight:"600"}}>TODOLIST APP</h1>
      <input style={{width:"20rem"}} type="text" placeholder="Add Task" value={task} onChange={(e)=>setTask(e.target.value)}></input>
      <br></br>
      <button className="btn btn-primary" onClick={addtask}>Add Task</button>
      <ul style={{marginRight:"2rem"}}>
        {list.map((item)=>(
         <li key={item.id} >
            <div>
              {editId === item.id ? (
                <>
                <input type="text" placeholder="Edit Task" value={editText} onChange={(e)=>setEditText(e.target.value)}/>
                </>
              ):(
                <>
                {item.text}
                </>
              )}
            </div>
            <div>
              {editId === item.id ? (
                <>
                <button className="btn btn-success" onClick={()=>savetask(item.id)}>Save</button>
                </>
              ):
              (
                <>
                <button className="btn btn-info" onClick={()=>edittask(item)}>Edit</button>
                </>
              )
            }
            <button style={{marginLeft:"5px"}} className="btn btn-danger" onClick={()=>deletetask(item.id)}>Delete</button>
            </div>

         </li>

        ))}
          {list.length > 0 && 
      (
        <button  className="btn btn-warning" onClick={clearall}>ClearAll</button>
      )}
      </ul>
    
    </center>
    </>
  )
}
export default App


