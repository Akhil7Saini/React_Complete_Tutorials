/* 
    Components are independent, reusable pieces of UI in a React application.
    Each component returns some JSX (UI) and can have its own logic, data, and styling.
*/


import React from 'react'
import Card from "./components/Card.jsx"
import Navbar from "./components/Navbar.jsx"

const App = () => {

  const user = "Akhil"
  const age = 25

  return (
    <div>
      <div className='nav'>
        <Navbar />
      </div>

      <div className='nav'>
        <Navbar />
      </div>
      
      <div className='card'>
        <h1>Hello Guys, I am {user}</h1>
        <h3>I am {age} years old</h3>
        <Card />
      </div>

      <div className='card'>
        <h1>Hello Guys, I am {user}</h1>
        <h3>I am {age} years old</h3>
        <Card />
      </div>
    </div>
  )
}

export default App
