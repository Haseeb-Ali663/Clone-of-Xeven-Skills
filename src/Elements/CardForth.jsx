import React from "react";

export default function CardForth({ Name, Title, ImageSrc }) {
  return (
    <div className='w-[265px] h-[420px] bg-white rounded-2xl shadow-md flex flex-col items-center justify-start overflow-hidden border border-gray-200'>
      {/* Image */}
      <img
        src={ImageSrc} // change this path to your actual image
        alt={Name}
        className='w-[240px] h-[300px] object-cover rounded-lg mt-3'
      />

      {/* Name */}
      <h1 className='text-[#203F7D] text-lg font-semibold mt-4'>{Name}</h1>

      {/* Title */}
      <p className='text-[#00C691] text-sm mb-4'>{Title}</p>

      {/* Bottom line */}
      <div className='w-8 h-[3px] bg-[#0092FF] rounded-full mb-3'></div>
    </div>
  );
}
