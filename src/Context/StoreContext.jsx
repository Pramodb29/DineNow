import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";
export const Storecontext=createContext(null)

const StoreContextProvider=(props)=>{

    const[cartitem,setcartitem]=useState({});



    const addTocart=(itemId)=>{
        // if statement will create the new entry for our foodproduct
        // if theat product id is not available in our cart item then if
        //condition execuite if the product already available in the cartitem else 
        //condition execuites increase the value by 1
        if(!cartitem[itemId]){
            setcartitem((prev)=>({...prev,[itemId]:1}))
        }
        else{
            setcartitem((prev)=>({...prev,[itemId]:prev[itemId]+1}))
        }
    }
    //functionality decrease the value by 1 remove the product from cart 
    const removeFromcart = (itemId) => {
        setcartitem((prev) => {
            if (prev[itemId] > 1) {
                return { ...prev, [itemId]: prev[itemId] - 1 }
            } else {
                // If quantity is 1, remove the item from cart
                const updatedCart = { ...prev }
                delete updatedCart[itemId]
                return updatedCart
            }
        })
    }
    
    const getTotalCartammount=()=>{
        let totalAmmount=0;
        for(const item in cartitem){
            // when the product id is match with the item this meand the product 
            // available in the cart
            if(cartitem[item]>0){
                let itemInfo=food_list.find((product)=>product._id===item);
                totalAmmount += itemInfo.price*cartitem[item];
            }
           
        }
        return totalAmmount;
    }

   
    const contextValue={
        food_list,
        cartitem,
        setcartitem,
        addTocart,
        removeFromcart,
        getTotalCartammount
    }
    return(
        <Storecontext.Provider value={contextValue}>
            {props.children}
        </Storecontext.Provider>
    )

}
export default StoreContextProvider;