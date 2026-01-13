import React from 'react'
import Navbar from './components/Navbar.jsx'
import { useState } from 'react'

const App = () => {

  const [theme, setTheme] = useState('Light')

  return (
    <div>
      <Navbar theme={theme}>
        
        {/* <h2>This is navbar</h2>
        <h2>This is Badiya vala navbar</h2> */}
      </Navbar>
    </div>
  )
}

export default App