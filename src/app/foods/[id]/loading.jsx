import React from "react";

const Loading = () => {
  return (
    <div className="max-w-5xl mx-auto p-5 animate-pulse">
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden md:flex gap-6">
        
        {/* Image Skeleton */}
        <div className="md:w-1/2 h-[300px] bg-gray-300"></div>

        {/* Content Skeleton */}
        <div className="md:w-1/2 p-5 space-y-4">
          <div className="h-6 bg-gray-300 rounded w-3/4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>
          <div className="h-4 bg-gray-300 rounded w-1/3"></div>

          <div className="h-8 bg-gray-300 rounded w-1/4 mt-4"></div>

          <div className="flex gap-3 mt-6">
            <div className="flex-1 h-10 bg-gray-300 rounded-lg"></div>
            <div className="flex-1 h-10 bg-gray-300 rounded-lg"></div>
          </div>
        </div>
      </div>

      {/* Video Skeleton */}
      <div className="mt-8 h-[400px] bg-gray-300 rounded-xl"></div>
    </div>
  );
};

export default Loading;