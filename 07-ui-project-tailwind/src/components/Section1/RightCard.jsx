import React from 'react'
import RightCardContent from './RightCardContent.jsx'

const RightCard = (props) => {
  return (
    <div className='h-full w-80 overflow-hidden shrink-0 relative rounded-4xl transform transition-all duration-300 ease-out hover:scale-105 hover:-translate-y-3 hover:shadow-2xl'>
      <img className='h-full w-full object-cover' src={props.img} alt="" />
      
      <RightCardContent id={props.id} tag={props.tag}/>
    </div>
  )
}

export default RightCard
