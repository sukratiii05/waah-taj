import React from 'react'
import { BrowserRouter , Routes, Route } from 'react-router-dom'
import Home from './Home'
import Experiences from './Experiences'


import Contact from './Contact'
import Offer from './Offer'
import Hotels from './components/Hotels'
const App = () => {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/experience' element={<Experiences/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/offer' element={<Offer/>}></Route>
        <Route path='/hotels' element={<Hotels/>}></Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App