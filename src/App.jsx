import React, { useState } from 'react'
import NavBar from './Components/Navbar/NavBar'
import { Route, Routes } from 'react-router-dom'
import Placeorder from './Pages/PlaceOrder/Placeorder'
import Cart from './Pages/Cart/Cart'
import Home from './Pages/Home/Home'
import Fotter from './Components/Footer/Fotter'
import Login from './Components/Loginpopup/Login'
const App = () => {

  const[showlogin, setshowlogin]=useState(false)
  return (
    <>
    {showlogin?<Login setshowlogin={setshowlogin}/>:<></>}
    <div className='app'>
      <NavBar setshowlogin={setshowlogin}/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/order' element={<Placeorder/>}></Route>
      </Routes>
    </div>
    <Fotter/>
    </>
  )
}

export default App
