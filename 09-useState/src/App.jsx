import React, { use, useState } from 'react'

const App = () => {

  // let a = 20
  // const changeA = () => {
  //   console.log(a)
  //   a += 10
  //   console.log(a)
  // }

  // const [num, changeNum] = useState(10)
  // const [username, setUser] = useState("Akhil")

  // const changeUser = () => {
  //   setUser("Sahil")
  // }

  // return (
  //   <div>
  //     <h1>Value of a is {num} <br /> Value of user is {username} </h1>
  //     <button onClick={() => {changeNum(30)}}>Change A</button>
  //     <button onClick={changeUser}>Change User</button>
  //   </div>
  // )


    // COUNTER
  // const [num, setCount] = useState(0)

  // return(
  //   <div className='main'>
  //     <div id='hd1'>
  //       <h1>Count - <span>{num}</span></h1>
  //     </div>
  //     <div id='btn'>
  //       <button onClick={()=>{setCount(num+1)}}>Increase</button>
  //       <button onClick={()=>{setCount(Math.max(0, num-1))}}>Decrease</button>
  //     </div>
  //   </div>
  // )


      // Object
  //  const [data, setData] = useState({user:"Akhil", age:25})

  //  const btnClicked = () => { 
  //       // INCORRECT WAY
  //   // const newData = {...data}
  //   // newData.user = "Aman"
  //   // newData.age = 23
  //   // setData(newData)

  //         // CORRECT WAY
  //     setData({
  //       ...data,
  //       user: "Amit",
  //       age: 24
  //     })
  //  }

  // return(
  //   <div>
  //     <h1>{data.user}, {data.age}</h1>

  //     <button onClick={btnClicked}>Click</button>
  //   </div>
  // )



      // Array
 


      // Batch Update
    const [num, setNum] = useState(10)

   const btnClicked = () => { 
          // Increase by 1 only
      // setNum(num+1)
      // setNum(num+1)
      // setNum(num+1)
      // setNum(num+1) 

          // Right way
      setNum(prev=>(prev+1))
      setNum(prev=>(prev+1))
      setNum(prev=>(prev+1))
      setNum(prev=>(prev+1))
   }

  return(
    <div>
      <h1>{num}</h1>

      <button onClick={btnClicked}>Click</button>
    </div>
  ) 


}

export default App
