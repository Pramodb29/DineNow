import React from 'react';
import Carousel from 'react-bootstrap/Carousel';
import './Header.css';
import { assets } from '../../assets/assets';

const Header = () => {
  return (
    <div className="header">
      <Carousel controls={false} indicators={true} fade interval={2500}>
        
        {/* First Slide */}
        <Carousel.Item>
          <img
            className="d-block w-100 carousel-img"
            src={assets.food}
            alt="First slide"
          />
          <Carousel.Caption className="caption-left">
           <div  style={{width:"500px",height:"200px",fontSize:"40px", marginLeft:"-140px",marginTop:"-50px",textAlign:"left",fontWeight:"bolder",color:"white"}}>
          
           </div>
            
            <h2>Fresh & Delicious Every Bite</h2>
            <h4>Savor the taste of freshly made dishes, crafted just for you.</h4>
          </Carousel.Caption>
        </Carousel.Item>

        {/* Second Slide */}
        <Carousel.Item>
          <img
            className="d-block w-100 carousel-img"
            src={assets.cook}
            alt="Second slide"
          />
          <Carousel.Caption className="caption-left">
            
          
            <h2>Crafted with a Chef’s Passion</h2>
            <h4>Every dish tells a story, cooked to perfection just for you.</h4>
          </Carousel.Caption>
        </Carousel.Item>

        {/* Third Slide */}
        <Carousel.Item>
          <img
            className="d-block w-100 carousel-img"
            src={assets.delivery}
            alt="Third slide"
          />
          <Carousel.Caption className="caption-left">
            
            
            <h2>Your Favorite Meals, Right to You</h2>
            <h4>Fresh flavors delivered whenever you crave them.</h4>
          </Carousel.Caption>
        </Carousel.Item>

      </Carousel>
    </div>
  );
};

export default Header;
