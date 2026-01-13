import React from 'react'
import LeftHeroText from './LeftHeroText.jsx'
import LeftArrow from './LeftArrow.jsx'

const LeftContent = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between'>
      <LeftHeroText />
      <LeftArrow />
    </div>
  )
}

export default LeftContent
