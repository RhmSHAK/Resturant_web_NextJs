import React, { useState } from "react";

const ReviewsCard = ({ rev,  currentUserEmail }) => {
  const { user, photo, rating, review, likes, date } = rev;

  const [likeList, setLikeList] = useState(likes || []);

  const isLiked = likeList.includes(currentUserEmail);

  const handleLike = () => {
    if (!currentUserEmail) return;

    if (isLiked) {
      setLikeList(likeList.filter((mail) => mail !== currentUserEmail));
    } else {
      setLikeList([...likeList, currentUserEmail]);
    }
  };

  return (
    <div className="p-4 border rounded-2xl shadow-md hover:shadow-lg transition space-y-3">
      {/* User Info */}
      <div className="flex items-center gap-3">
        <img
          src={photo}
          alt={user}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold text-lg">{user}</h3>
          <p className="text-sm text-gray-500">
            {new Date(date).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Rating */}
      <div className="text-yellow-500">
        {"★".repeat(rating)}
        {"☆".repeat(5 - rating)}
      </div>

      {/* Review */}
      <p className="text-gray-700 leading-relaxed">{review}</p>

      {/* Like */}
      <div className="flex justify-between items-center pt-2">
        <button
          onClick={handleLike}
          className={`px-4 py-1 rounded-full text-sm font-medium transition ${
            isLiked
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {isLiked ? "Liked" : "Like"}
        </button>

        <span className="text-sm text-gray-500">
          {likeList.length} likes
        </span>
      </div>
    </div>
  );
};

export default ReviewsCard;
