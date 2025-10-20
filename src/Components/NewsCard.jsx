import React from "react";
import { FaEye, FaStar } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    rating,
    total_view,
    author,
    thumbnail_url,
    details,
  } = news;

  // Format date nicely
  const formattedDate = new Date(author.published_date).toLocaleDateString(
    "en-GB",
    {
      year: "numeric",
      month: "short",
      day: "2-digit",
    }
  );

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-lg transition">
      {/* Author Info */}
      <div className="flex items-center gap-3 p-4 border-b">
        <img
          src={author.img}
          alt={author.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold text-sm">{author.name}</h3>
          <p className="text-xs text-gray-500">{formattedDate}</p>
        </div>
      </div>

      {/* Thumbnail & Title */}
      <div className="p-4">
        <h2 className="font-bold text-lg mb-3 leading-snug hover:text-primary cursor-pointer">
          {title}
        </h2>
        <figure>
          <img
            src={thumbnail_url}
            alt={title}
            className="w-full h-56 object-cover rounded-xl"
          />
        </figure>
      </div>

      {/* Details */}
      <div className="px-4 text-gray-600 text-sm">
        {details.slice(0, 180)}...
        <span className="text-primary font-medium cursor-pointer ml-1 hover:underline">
          Read More
        </span>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-4 py-3 mt-2 border-t">
        <div className="flex items-center gap-1 text-warning">
          <FaStar />
          <span className="text-sm font-semibold">{rating.number}</span>
        </div>
        <div className="flex items-center gap-1 text-gray-500">
          <FaEye />
          <span className="text-sm">{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
