import axios from 'axios'
import { useState } from 'react'

const App = () => {

      //  calling API using "fetch"
  // async function getData1(){
  //   const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')
  //   console.log(response)
  // }

  // const getData2 = async () => {
  //   const response = await fetch('https://jsonplaceholder.typicode.com/users')
  //   const data = await response.json()
  //   console.log(data)
  // }


      // calling API using "axios"
    const getData1 = async () => {
      const {data} = await axios.get('https://jsonplaceholder.typicode.com/posts')
      console.log(data)
    }

    const [data, setData] = useState([])

    const getData2 = async () => {
      const response = await axios.get('https://picsum.photos/v2/list')
      setData(response.data)
    }


  return (
    <div>
      {/* <button onClick={getData1}>Get Data 1</button> */}
      <button onClick={getData2}>Get Data 2</button>
      <div>
        {data.map(function(elem, idx){
          return <h3>Hello {elem.author} - {idx}</h3>
        })}
      </div>
    </div>
  )
}

export default App
