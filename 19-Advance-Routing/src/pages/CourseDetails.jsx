import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetails = () => {

    const params =  useParams()

  return (
    <div>
                {/* Dynamic Routing */}
        <h1>{params.courseId} Course Details Page</h1>
    </div>
  )
}

export default CourseDetails