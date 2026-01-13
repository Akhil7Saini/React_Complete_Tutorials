import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between bg-cyan-900 px-4 py-8'>
      <h2 className='text-2xl font-bold'>Website</h2>

      <div className='flex gap-10'>
        <Link className='text-lg font-semibold' to={'/'}>Home</Link>
        <Link className='text-lg font-semibold' to={'/about'}>About</Link>
        <Link className='text-lg font-semibold' to={'/courses'}>Courses</Link>
        <Link className='text-lg font-semibold' to={'/product'}>Product</Link>
      </div>
    </div>
  )
}

export default Navbar