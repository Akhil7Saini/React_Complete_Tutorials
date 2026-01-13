import React from 'react'
import LeftContent from './LeftContent.jsx'
import RightContent from './RightContent.jsx'

const Page1Content = (porps) => {
  return (
    <div className='px-16 pb-10 h-[90vh] flex items-center gap-10'>
      <LeftContent />
      <RightContent user={porps.user}/>
    </div>
  )
}

export default Page1Content
