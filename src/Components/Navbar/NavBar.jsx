import React, { useContext, useState } from 'react'
import './NavBar.css'
import { assets } from '../../assets/assets'
import {Link} from 'react-router-dom'
import { Storecontext } from '../../Context/Storecontext'
const NavBar = ({setshowlogin}) => {

    const[menu, setmenu]=useState("home");
    const{getTotalCartammount}=useContext(Storecontext)

  return (
    <div className='navbar'>
      <div>
        <Link to='/'><img src={assets.logo}  className='logo'/></Link>
      </div>
      <ul className='navbar-menu'>
        <Link to='/' onClick={()=>setmenu("home")} className={menu==="home"?"active":""}>Home</Link>
        <a href='#explore-menu' onClick={()=>setmenu("menu")} className={menu==="menu"?"active":""}>Menu</a>
        <a href='#app-download' onClick={()=>setmenu("mobile-app")} className={menu==="mobile-app"?"active":""}>Mobile-App</a>
        <a href='#footer' onClick={()=>setmenu("contact-us")} className={menu==="contact-us"?"active":""}>Contact Us</a>
        <a href='#explore-testimonial' onClick={()=>setmenu("")} className={menu==="explore-testimonial"?"active":""}>Testimonial</a>
      </ul>
      <div className='navbar-right'>
        <img src={assets.search_icon}></img>
        <div className='navbar-search-icon'>
           <Link to='/cart'> <img src={assets.basket_icon}></img></Link>
        <div className={getTotalCartammount()===0?"":"dot"}>

        </div>
        </div>
        <button onClick={()=>setshowlogin(true)}>Sign in</button>
      </div>
    </div>
  )
}

export default NavBar
