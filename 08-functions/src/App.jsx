import React from 'react'

const App = () => {

  const btnClicked = () => {
    console.log('Button Clicked')
  }

  const mouseEnter = () => {
    console.log("Mouse Entered")
  }

  const inputChanging = (val) => {
    console.log(val)
  }


  return (
    <div>
      <h1>App</h1>
      <button onMouseEnter={mouseEnter} onClick={btnClicked}>Click here</button>

      <br />

      <button onClick={() => {
        console.log("Clicked")
      }}>
        Explore This
      </button>

      <br />

      <input
        onChange={function(elem){
          inputChanging(elem.target.value)
        }}
       type="text" placeholder='Enter Name'/>

    </div>
  )
}

export default App
