import React from 'react'
import Card from './components/Card.jsx'

const App = () => {
  return (
    <div className='parent'>
      <Card 
        user="Akhil Saini"
        img='https://images.unsplash.com/photo-1622023798750-8835db5b45f7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        age={27}
      />
      <Card 
        user="Shivam Saini"
        img='https://plus.unsplash.com/premium_photo-1690571200236-0f9098fc6ca9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3BhY2V8ZW58MHx8MHx8fDA%3D'  
        age={23}
      />
      <Card 
        user="Sarvasya Gambhir"
        img='https://images.unsplash.com/photo-1543796076-c8a565501995?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzh8fGNhcnN8ZW58MHx8MHx8fDA%3D'
        age={25}
      />
      <Card 
        user="Ansh Pahwa"
        img='https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGFuaW1hbHxlbnwwfHwwfHx8MA%3D%3D'  
        age={29}
      />
      <Card 
        user="Amritjot Singh"
        img='https://plus.unsplash.com/premium_photo-1661964177687-57387c2cbd14?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGFuaW1lfGVufDB8fDB8fHww'
        age={21}
      />
    </div>
  )
}

export default App
