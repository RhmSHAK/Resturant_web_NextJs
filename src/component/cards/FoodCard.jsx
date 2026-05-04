import Link from "next/link";
import React from "react";

const FoodCard = ({ food }) => {
  const { title, foodImg, price, category,id } = food;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      
      {/* Image */}
      <div className="h-48 w-full overflow-hidden">
        <img
          src={foodImg}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <p className="text-sm text-gray-500">{category}</p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-xl font-bold text-green-600">
            ৳{price}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-4">
          <button
            // onClick={() => onAddToCart(food)}
            className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
          >
            Add to Cart
          </button>

          <Link
            // onClick={() => onViewDetails(food)}
            href={`/foods/${id}`}
            className="flex-1 border text-center border-gray-300 py-2 rounded-lg hover:bg-green-600 transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;