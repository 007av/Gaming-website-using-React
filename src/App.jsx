import React from 'react'
import Home from './Pages/Home'
import { Routes, Route }  from 'react-router-dom'

import './App.css'
import Contact from './Pages/Contact'
import Service from './Pages/Service'
import About from './Pages/About'
import Header from './Components/Header'
import Footer from './Components/Footer'

const App = () => {
  return (
  <> 
  {/* <Header /> */}
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path='/About' element={<About />}></Route>
    <Route path='/Contact' element={<Contact />}></Route>
    <Route path='/Service' element={<Service />}></Route>
  </Routes>
  {/* <Footer/> */}
  </>
  )
}

export default App
