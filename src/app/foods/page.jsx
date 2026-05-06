import FoodCard from '@/component/cards/FoodCard';
import React from 'react';
import CartItem from './CartItem';
import InputSearch from '@/component/InputSearch';

const getFoods = async (search) => {
    const res = await fetch(` https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search}`);
    const data = await res.json();
    await new Promise((resolve) => setTimeout(resolve, 3000))
    return data.foods || []
}

const FoodsPage = async ({searchParams}) => {
    const {search = " "} = await searchParams;
    //console.log(data)

    const foods = await getFoods(search);

    return (
        <div>
            <h2 className="text-4xl text-center font-bold">Total Food Cart <span className="text-yellow-500">{foods.length}</span></h2>
            <div className="flex justify-center mt-4 mb-4">
                <InputSearch></InputSearch>
            </div>
            <div className="flex gap-5">
                <div className="flex-1 grid my-5 grid-cols-3 gap-5">
                    {
                        foods.map(food => <FoodCard key={food.id} food={food}></FoodCard>)
                    }
                </div>

                <div className="w-[250px] border-2 rounded-xl p-4 mt-6">
                     <h2 className="text-2xl font-bold text-center">Cart Items</h2> <hr />
                     <CartItem></CartItem>
                </div>
            </div>

        </div>
    );
};

export default FoodsPage;