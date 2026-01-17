import React, { useEffect, useState } from 'react'
import { getDatabase, ref, set, push, onValue, remove, update } from "firebase/database";


const App = () => {


  const db = getDatabase();
  let [task, setTask] = useState ("");
  let [taskList, setTaskList] = useState([]);
  let [editModel, setEditModel] = useState(false);
  let [updateModel, setUpdateModel] = useState("");
  let [id, setId] = useState(null)

  const handleChange = (e) =>{
    setTask(e.target.value);
  };

  const handleClick =() =>{
    set(push(ref(db, "todolist/")),{
      item:task,
    }).then(()=>{
      console.log("Successful")
    }).catch((err)=>{
      console.log(err)
    })
  }

  useEffect(() => {
    const starCountRef = ref(db, "todolist/");
    onValue(starCountRef, (snapshot) => {
      let array = [];
      snapshot.forEach((item) => {
        array.push({ ...item.val(), id: item.key })
      });
      setTaskList(array);
    });
  }, []);

  let handleDelete =(id)=>{
    remove(ref(db, "todolist/" + id))
  };

  let handleEdit = (id) =>{
    setId(id)
    setEditModel(!editModel)
  }

  let handleUpdate = ()=>{
    update(ref(db, "todolist/" + id),{
      item: updateModel
    }).then(()=>{
      setEditModel(false)
    })
  }
  return (
    <>
    <div className='max-w-85 mx-auto border-2 border-blue-800 p-10 rounded-[30px] bg-blue-100 mt-5'>
      <h1 className='text-2xl text-center font-bold mb-5'>My To-Do List</h1>
      <input onChange={handleChange} className='bg-white border border-blue-800 rounded-[5px] pl-1.5' type="text" placeholder='Add a new task' />
      <button onClick={handleClick} className='border border-blue-800 hover:text-white hover:bg-blue-700 ml-6 px-1.5 rounded-[5px]'>Add</button>

      {taskList.map((listItem)=>(
        <div className='flex justify-between my-1.5'>
        <ul className='m-1.5 '>
          {listItem.item}
        </ul>
        <div>
          <button onClick={()=>handleDelete(listItem.id)} className='border border-blue-800 hover:text-white hover:bg-red-700 ml-1.5 px-1.5 rounded-[5px]'>Delete</button>
        <button onClick={()=> handleEdit(listItem.id)} className='border border-blue-800 hover:text-white hover:bg-blue-700 ml-1.5 px-1.5 rounded-[5px] mb-1.5'>Edit</button>
        </div>
      </div>
      ))}
    </div>

    {editModel &&
    <div className='w-full flex items-center justify-center h-screen bg-blue-200/80 absolute top-0 left-0 '>
      <div className='flex items-center justify-center bg-white rounded-2xl relative'>
        <input onChange={(e)=>setUpdateModel(e.target.value)} className='bg-white border border-blue-800 rounded-md p-3 pl-1.5 w-125 m-10' type="text" placeholder='Update Your Task'/>
        <button onClick={handleUpdate} className='border border-blue-800 hover:text-white hover:bg-blue-700 px-1.5 rounded-[5px] mr-5'>Update</button>
        <div className='bg-red-800 text-white px-2 rounded-full absolute -top-2.5 -right-2.5'>X</div>
      </div>
    </div>
    }
    </>
  )
}

export default App;