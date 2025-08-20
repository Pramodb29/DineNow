import React, { useContext } from 'react'
import { Storecontext } from '../../Context/Storecontext'
import Foofitems from '../FoodItem/foofitems'
import './Showfood.css'
const Showfood = ({category,}) => {
    const {food_list}=useContext(Storecontext)
  return (
    <div className='food-display' id="food-display">
      <h2>Top Dishes near you</h2>
      <div className='food-display-list'>
        {food_list.map((item,index)=>{
          if(category==="All" || category===item.category){

            
            return <Foofitems key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} />
          }
           
        })}
      </div>
    </div>
  )
}

export default Showfood
