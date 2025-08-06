import React from 'react'
import { useState } from 'react'

function Hero() {

    const addTask = () => {
        if (input.trim() === "") return
        setTasks([...tasks, { text: input , completed: false}])
        setInput("")
    }

    const deleteTask = (index) => {
        const newTask = tasks.filter((_,i) => i !== index)
        setTasks(newTask)
    }

    const toggleTask = (index) => {
        const updatedTask = tasks.map((task, i) => i === index ? { ...task, completed: !task.completed } : task)
        setTasks(updatedTask)
    }

    const [tasks, setTasks] = useState([])
    const [input,setInput] = useState("")

  return (
      <section className='w-full flex flex-col justify-center items-center mt-10'>
          <div className='w-1/2 p-10 bg-gray-500 flex rounded-2xl  mb-10'>
                <input value={input} onChange={(e) => setInput(e.target.value)} className='w-full bg-white p-5 rounded-l-full outline-none border-none' type="text" />
                <button onClick={addTask} className='text-white p-5 bg-blue-500 cursor-pointer rounded-r-full'>Add</button>
          </div>
          <div className='w-1/2 p-10 bg-gray-500 flex rounded-2xl'>
              <ul className="w-full flex flex-col gap-3 text-white text-xl">
                    {tasks.map((task, index) => (
                      <li key={index} className="w-full flex justify-between items-center bg-gray-700 p-4 rounded-lg">
                        <div className="flex items-center gap-3">
                          <input checked={task.completed} onChange={()=>toggleTask(index)} type="checkbox" />
                          <span className={task.completed ? "line-through" : "" }>{task.text}</span>
                        </div>
                        <button onClick={()=>deleteTask(index)} className="cursor-pointer p-2 px-4 bg-red-500 text-white rounded-full">X</button>
                      </li>
                    ))}
                </ul>
          </div>
        </section>
    )
}

export default Hero