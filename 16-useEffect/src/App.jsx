import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {

  // const [num1, setNum1] = useState(1)
  // const [num2, setNum2] = useState(100)

  // useEffect(function(){
  //   console.log('Use effect is running...')
  // })

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  useEffect(function(){
    aChanging()
    console.log("use effect is runninng...")
  }, [a])

  function aChanging(){
    console.log('A ki value change ho gyi')
  }

  function bChanging(){
    console.log('B ki value change ho gyi')
  }

  return (
    <div>
      {/* <h1>Num1 - {num1}</h1>
      <h1>Num2 - {num2}</h1>
      <button 
        onMouseEnter={() => {
          setNum1(num1+1)
        }}
        onMouseLeave={() => {
          setNum2(num2+10)
        }}
      >Click</button> */}

      <h1>A is {a}</h1>
      <h1>B is {b}</h1>
      <button onClick={() => {setA(a+1)}}>Change A</button>
      <button onClick={() => {setB(b-1)}}>Change B</button>
    </div>
  )
}

export default App
