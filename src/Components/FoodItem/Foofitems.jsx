import React, { useContext } from 'react'
import './Fooditems.css'

import { assets } from '../../assets/assets'
import { Storecontext } from '../../Context/Storecontext'
const Foofitems = ({id,name,price,description,image}) => {

 
  const{cartitem,addTocart,removeFromcart} = useContext(Storecontext);

    return (
    <div className='food-item'>
        <div className='food-item-img-container'>
            <img src={image} className="food-item-image" alt=''/>

            {/* Add Icon (+) Code */}
            
            {!cartitem[id]?<img className='add' onClick={()=>addTocart(id)} src={assets.add_icon_white} alt=''/>
                :<div className='food-item-counter'>
                    <img onClick={()=>removeFromcart(id)} src={assets.remove_icon_red} alt=''/>
                    <p style={{marginTop:"15px"}}>{cartitem[id]}</p>
                    <img onClick={()=>addTocart(id)} src={assets.add_icon_green} alt=''></img>
                </div>
            }
        </div>
        <div className='fodd-item-info'>
            <div className='food-item-name-rating'>
                <p>{name}</p>
                <img style={{marginTop:"-15px"}}src={assets.rating_starts} alt=''/>
                
            </div>
            <p className='food-item-desc'>{description}</p>
            <p className='food-item-price'>&#8377;{price}
            </p>
        </div>
      
    </div>
  )
}

export default Foofitems







