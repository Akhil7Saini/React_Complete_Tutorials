import Nav2 from './Nav2.jsx'
import { useContext } from 'react'
import { PostDataContext } from '../context/ThemeContext.jsx'

const Navbar = (props) => {

    const data = useContext(PostDataContext)

  return (
    <div>
        <div className='nav'>
            <h2>{data}</h2>
                
                { /*Passing Context Through Childern */}
            {/* {props.children[0]}
            {props.children[1]} */}

            {/* <Nav2 theme={props.theme}/> */}

            <Nav2 />
        </div>
    </div>
  )
}

export default Navbar
