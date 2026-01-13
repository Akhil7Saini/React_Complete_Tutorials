import { useContext } from 'react'
import Nav2 from './Nav2.jsx'
import { ThemeDataContext } from '../context/ThemeContext.jsx'

const Navbar = () => {

  const [theme] = useContext(ThemeDataContext)

  return (
    <div>
        <div className={theme}>
            <h2>Website</h2>
            <Nav2 />
        </div>
    </div>
  )
}

export default Navbar
