import React, { useContext } from 'react'
import './Cart.css'
import { Storecontext } from '../../Context/Storecontext'
import { useNavigate } from 'react-router-dom'
import { MdDelete } from "react-icons/md";

const Cart = () => {
  const navigate = useNavigate();
  const { cartitem, food_list, removeFromcart, getTotalCartammount } = useContext(Storecontext);

  return (
    <div className='cart'>
      <h2 className="cart-heading">Shopping Cart</h2>

      <div className='cart-item'>
        <div className='cart-items-title'>
          <p>Remove</p>
          <p>Image</p>
          <p>Product</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
        </div>
        <hr />

        {food_list.map((item) => {
          if (cartitem[item._id] > 0) {
            return (
              <div key={item._id}>
                <div className='cart-items-title cart-items-item'>
                  <MdDelete 
                    className="delete-icon"
                    onClick={() => removeFromcart(item._id)} 
                  />
                  <img src={item.image} alt={item.name} />
                  <p>{item.name}</p>
                  <p>&#8377;{item.price}</p>
                  <p>{cartitem[item._id]}</p>
                  <p>&#8377;{item.price * cartitem[item._id]}</p>
                </div>
                <hr />
              </div>
            )
          }
          return null;
        })}
      </div>

      <div className='cart-bottom'>
        <div className='cart-coupon'>
          <h3>Coupon</h3>
          <p>Enter your coupon code if you have one.</p>
          <div className='cart-promocode-input'>
            <input type='text' placeholder='Coupon Code' />
            <button>APPLY COUPON</button>
          </div>
        </div>

        <div className='cart-total'>
          <h3>Cart Total</h3>
          <div className='cart-total-details'>
            <p>Subtotal</p>
            <p>&#8377;{getTotalCartammount()}</p>
          </div>
          <div className='cart-total-details'>
            <p>Shipping</p>
            <p>&#8377;{getTotalCartammount() === 0 ? 0 : 35}</p>
          </div>
          <div className='cart-total-details total'>
            <b>Total</b>
            <b>&#8377;{getTotalCartammount() === 0 ? 0 : getTotalCartammount() + 35}</b>
          </div>
          <button onClick={() => navigate('/order')}>PROCEED TO CHECKOUT</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
