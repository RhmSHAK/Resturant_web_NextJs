import React from "react";

const ReviewSkeleton = () => {
  return (
    <div className="animate-pulse p-4 border rounded-2xl shadow-sm space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
        <div className="space-y-2">
          <div className="w-32 h-3 bg-gray-300 rounded"></div>
          <div className="w-24 h-3 bg-gray-200 rounded"></div>
        </div>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded"></div>
      <div className="w-5/6 h-3 bg-gray-200 rounded"></div>
      <div className="w-4/6 h-3 bg-gray-200 rounded"></div>
      <div className="flex justify-between items-center pt-2">
        <div className="w-16 h-6 bg-gray-300 rounded"></div>
        <div className="w-12 h-6 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};

export default ReviewSkeleton;