import React from "react";

export default function Card({ imageSrc, title, description }) {
  return (
    <div className='w-[300px] h-[360px] p-4 bg-white shadow-lg hover:shadow-2xl rounded-lg flex flex-col items-center text-center transition'>
      <img
        src={imageSrc}
        alt={title}
        className='w-[150px] h-[150px] object-contain mb-4'
        onError={(e) =>
          (e.target.src = "https://placehold.co/150x150?text=No+Image")
        }
      />
      <h1 className='text-xl font-bold text-[#203F7D] mb-2'>{title}</h1>
      <p className='text-sm text-gray-600'>{description}</p>
    </div>
  );
}
