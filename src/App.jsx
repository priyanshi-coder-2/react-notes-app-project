import React, { useState } from 'react'

const App = () => {
  const [user, setUser]=useState("");
  const [details, setDetail]=useState("");
  const [task,setTask] = useState([]);
  const submitHandler=(e)=>{
    e.preventDefault();
   const copy=[...task];
   copy.push({user,details});
   setTask(copy);
   
   setUser('');
   setDetail('');
    
  }
  const deleteNote=(idx)=>{
    const copyTask=[...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
  }
  return (
    
    <div className='h-screen  lg:flex bg-black  text-white'>
      
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}className="flex  flex-col lg:w-1/2 gap-4 p-20">
        <h1 className='text-3xl font-bold'>Add Notes</h1>
        <input type="text" placeholder="Enter task" value={user} className="px-5 py-2 border-2 w-full rounded outline-none" onChange={(e)=>{
          setUser(e.target.value) 
        }}/>
        <textarea type="text" placeholder="Enter details" value={details} className="px-7 py-2 w-full border-2 rounded outline-none " onChange={(e)=>{
          setDetail(e.target.value)
          
        }}
          
        />
        <button className='bg-white text-black active:bg-gray-200 p-2 w-full'>Add Notes</button>
        </form>
        <div className='  lg:w-1/2  p-20 lg:border-l-2'>
          <h1 className='text-3xl font-bold'>Recent Notes</h1>
          <div id="right" className=' flex flex-wrap  mt-5 gap-5 h-full overflow-auto '>
            {task.map((elem,idx)=>{
              return <div className='   flex flex-col justify-between relative h-50 w-40  text-black rounded-2xl bg-[url(https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png)] bg-cover py-6 px-4'  >
                <h3 className='text-xl font-bold leading-tight'>{elem.user}</h3>
                <p className='leading-tight text-gray-800  text-xs font-semibold'>{elem.details}</p>
                <button onClick={()=>{
                  deleteNote(idx);
                }} className=' bg-red-400 w-full rounded active:bg-red-100 text-white text-s'>Delete</button>
              </div>;
            })

            }
          </div>
          
          
        </div>
          


      
    </div>
  )
}

export default App
