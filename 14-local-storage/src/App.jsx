const App = () => {

  // localStorage.setItem('user', 'Akhil')
  // localStorage.setItem('age', 24)

  // const user = localStorage.getItem('user')
  // console.log(user)

  // const age = localStorage.getItem('age')
  // console.log(age)

  // localStorage.removeItem('age')
  // console.log(age)

  // const data = {username: 'Akhil', age: 24, city: 'Ambala'}
  // localStorage.setItem('data', JSON.stringify(data))

  const data1 = JSON.parse(localStorage.getItem('data'))
  console.log(typeof(data1))

  return (
    <div>
      App
    </div>
  )
}

export default App
