import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([]) 

  const formHandler = (e) => {
    e.preventDefault()
    console.log("Form Submitted")

    const copyTask = [...task]
    copyTask.push({title, details})
    setTask(copyTask)
    console.log(copyTask)


    console.log(title)
    console.log(details)
    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [... task]
    copyTask.splice(idx, 1)
    setTask(copyTask)
  }

  return (
    <div className='h-screen bg-gray-950 text-white lg:flex'>

      <form onSubmit={(e) => {formHandler(e)}} className='flex flex-col items-start p-10 gap-4 lg:w-1/2'>
          
          <h1 className='text-4xl font-bold mb-2'>Add Notes</h1>

          <input className= 'border-2 rounded outline-none px-5 py-2 font-medium w-full' type='text' placeholder='Enter Notes Heading' value={title} onChange={(e) => setTitle(e.target.value)}/>

          <textarea className='border-2 rounded outline-none h-32 flex items-start w-full flex-row px-5 py-2 font-medium' type='text' placeholder='Enter Details' onChange={(e) => {setDetails(e.target.value)}} value={details} />

          <button className='bg-white text-black border-2 rounded outline-none px-5 py-2 font-medium w-full active:bg-gray-200 active:scale-95'>Add Note</button>
      </form>

      <div className='lg:w-1/2  lg:border-l-2 gap-5 bg-gray-950 p-10'>

        <h1 className='text-3xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-evenly mt-5 p-4 gap-5 h-full overflow-auto'>
          
          {task.map(function(elem, idx){
            return <div key={idx} className='h-72 w-50 rounded-2xl bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] bg-cover bg-black p-5 flex flex-col justify-between'>

              <div className='overflow-auto no-scrollbar'>
                <h3 className='mt-1 leading-tight text-xl font-bold text-black break-words'>{elem.title}</h3>
                <p className='mt-3 leading-tight font-medium text-justify text-gray-700 break-words'>{elem.details}</p>
              </div>
              
              <button className='w-full active:scale-95 bg-red-600 py-1 text-xs rounded-xl text-white mt-2' onClick={() => {deleteNote(idx)}}>Delete</button>
            </div>
             
          })}

          
        </div>
        
      </div>

    </div>
  )
}

export default App
