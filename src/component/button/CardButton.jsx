"use client"
import React, { use, useState } from 'react';
import { CartContext } from '../../../CartProvider';

const CardButton = ({food}) => {

    const  [inCart, setInCart] = useState(false)
    const {addToCart} = use(CartContext)

     

    const handleAdd2Cart =()=>{
        addToCart(food)
        setInCart(true) 
    }

    return (
        
        <button
            onClick={handleAdd2Cart}
            disabled={inCart}
            className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 disabled:bg-gray-100 disabled:text-gray-400 "
          >
            {inCart? "Added": " Add to Cart"}
           
          </button>
       
    );
};

export default CardButton;