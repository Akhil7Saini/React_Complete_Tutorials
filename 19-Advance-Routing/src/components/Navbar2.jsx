import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar2 = () => {

    const nav = useNavigate()

  return (
    <div className='flex items-center justify-between bg-indigo-800 px-4 py-8'>
        <button className='font-medium bg-amber-500 px-5 py-2 rounded m-2 cursor-pointer active:scale-95 active:bg-amber-300'
        onClick={() => {
            nav('/')
        }}>
            Return to Home page
        </button>

        <button className='font-medium bg-amber-500 px-5 py-2 rounded m-2 cursor-pointer active:scale-95 active:bg-amber-300'
        onClick={() => {
            nav(-1)
        }}>
            Back
        </button>

        <button className='font-medium bg-amber-500 px-5 py-2 rounded m-2 cursor-pointer active:scale-95 active:bg-amber-300'
        onClick={() => {
            nav(+1)
        }}>
            Next
        </button>
    </div>
  )
}

export default Navbar2
