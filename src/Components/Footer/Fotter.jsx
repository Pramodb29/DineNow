import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Fotter = () => {
  return (
    <div className='footer' id='footer'>
      <div className='footer-content'>
        <div className='footer-content-left'>
        <img src={assets.logo} height={100} width={130} alt='' className='logo-img'/>
        <p>Fresh, hot, and full of flavor – we bring the meals you crave right to your door. 
          From quick snacks to hearty feasts, our menu is packed with choices for every taste. 
          Whether it’s lunch at work or dinner with family, we’ve got you covered. Fast delivery, 
          friendly service, and food that makes you smile.</p>
        <div className='footer-social-icon'>
            <img src={assets.facebook_icon} alt=''/>
            <img src={assets.twitter_icon} alt=''/>
            <img src={assets.linkedin_icon} alt=''/>
        </div>
        </div>
        <div className='footer-content-center'>
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className='footer-content-right'>
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+1-212-456-7890</li>
                <li>contact@gmail.com</li>
            </ul>
        </div>
       
      </div>
      <hr></hr>
      <p className='footer-copyright'>Copyright 2024 &copy; Foody.com - All Right Reserved</p>
    </div>
  )
}

export default Fotter
