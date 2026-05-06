"use client"
import React, { use } from 'react';
import { CartContext } from '../../../CartProvider';

const CartItem = () => {
    const {cart} = use(CartContext)
    return (
        <div>
            {cart.length} Item Added
        </div>
    );
};

export default CartItem;