import React from "react";

// Fetch single food
const getSingleFood = async (id) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
    // { cache: "no-store" } // ensures fresh data
  );

  if (!res.ok) return null;

  const data = await res.json();
  return data.details;
};

const Page = async ({ params }) => {
  const { id } = await params;
  const food = await getSingleFood(id);


  if (!food) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-semibold text-red-500">
          Food Not Found
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-5">
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden md:flex gap-6">
        
        {/* Image */}
        <div className="md:w-1/2">
          <img
            src={food.foodImg}
            alt={food.title}
            className="w-full h-[300px] md:h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="md:w-1/2 p-5 flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              {food.title}
            </h1>

            <p className="text-gray-500 mt-1">
              Category: {food.category}
            </p>

            <p className="text-gray-500">
              Area: {food.area}
            </p>

            <p className="text-3xl font-bold text-green-600 mt-4">
              ৳{food.price}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            <button className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">
              Add to Cart
            </button>

            <a
              href={food.video}
              target="_blank"
              className="flex-1 text-center border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              Watch Video
            </a>
          </div>
        </div>
      </div>

      {/* Video Preview
      <div className="mt-8">
        <iframe
          className="w-full h-[400px] rounded-xl"
          src={food.video.replace("watch?v=", "embed/")}
          title="Food Video"
          allowFullScreen
        ></iframe>
      </div> */}
    </div>
  );
};

export default Page;