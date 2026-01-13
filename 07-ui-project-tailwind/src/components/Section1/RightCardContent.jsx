import React from 'react'
import { ArrowRight } from 'lucide-react';

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8  flex flex-col justify-between'>
        <h3 className='bg-white rounded-full text-xl font-semibold h-10 w-10 flex justify-center items-center'>{props.id+1}</h3>
        <div>
            <p className='text-white text-lg text-shadow-2xs leading-relaxed mb-14'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem laborum laudantium veniam ipsum quam velit!</p>
            <div className='flex justify-between'>
                <button className='bg-blue-500 text-white font-medium px-3 py-2 rounded-full'>{props.tag}</button>
                <button className='bg-blue-500 text-white font-medium px-3 py-2 rounded-full'><ArrowRight size={20}/></button>
            </div>
        </div>
      </div>
  )
}

export default RightCardContent
