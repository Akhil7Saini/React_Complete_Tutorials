import React from 'react'
import Navbar from './components/Navbar.jsx'
import Navbar2 from './components/Navbar2.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Courses from './pages/Courses.jsx'
import CourseDetails from './pages/CourseDetails.jsx'
import Product from './pages/Product.jsx'
import ProductMain from './pages/ProductMain.jsx'
import Men from './pages/Men.jsx'
import Women from './pages/Women.jsx'
import Kids from './pages/Kids.jsx'
import Notfound from './pages/Notfound.jsx'
import { Routes, Route, useNavigate } from 'react-router-dom'



const App = () => {

  return (
    <div className='h-screen bg-black text-white'>

      <Navbar />
      <Navbar2 />
      
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/courses' element={<Courses />} />

              {/* Dynamic Routing */}
        <Route path='/courses/:courseId' element={<CourseDetails />} />

              // INCORRECT NESTED ROUTING
        {/* <Route path='/product' element={<Product />} />

        <Route path='/product/men' element={<Men />} />
        <Route path='/product/women' element={<Women />} /> */}


              {/* Correct NESTED ROUTING */}
        <Route path='/product' element={<Product />}>
          <Route index element={<ProductMain />} />
          <Route path='men' element={<Men />} />
          <Route path='women' element={<Women />} />
          <Route path='kids' element={<Kids />} />
        </Route>

        <Route path='*' element={<Notfound />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App