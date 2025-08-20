import React, { useState } from 'react'
import './Login.css'
import { assets } from '../../assets/assets'
const Login = ({setshowlogin}) => {

    const[currstate, setcurrstate] = useState("Login")
  return (
    <div className='login-popup'>
      <form className='login-popup-container'>
        <div className='login-popup-title'>
            <h2>{currstate}</h2>
            <img onClick={()=>setshowlogin(false)} src={assets.cross_icon} alt=''/>

        </div>
        <div className='login-popup-inputs'>
            {currstate==="Login"?<></>:<input type='text' placeholder='Your name' required/>}
            
            <input type='email' placeholder='Your email' required></input>
            <input type='password' placeholder='Your password' required></input>
        </div>
        <button>{currstate=="Sign up"?"Create account":"Login"}</button>
        <div className='login-popup-condition'>
            <input type='checkbox' required/>
            <p>By continuing, i agree to the terms of use & privacy policy</p>
        </div>
        {currstate==="Login"?<p>Create a new account? <span onClick={()=>setcurrstate("Sign up")}>Click here</span></p>:
        <p style={{marginTop:"-15px"}} >Already Have an account? <span style={{marginTop:"-15px"}} onClick={()=>setcurrstate("Login")}>Login here</span></p>}
        
        
      </form>
    </div>
  )
}

export default Login
