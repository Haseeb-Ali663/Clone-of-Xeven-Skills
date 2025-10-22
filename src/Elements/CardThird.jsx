import React from "react";

export default function CardThird({ heading, title, imageSrc }) {
  return (
    <div className='w-[303px] h-[376px] mb-[50px]'>
      <div className='mx-[10px] w-[283px] h-[376px] bg-white rounded-xl border-none'>
        <img
          src={imageSrc}
          alt=''
          className='w-[283px] h-[199px] rounded-tr-xl rounded-tl-xl'
        />
        <div className='w-[243px] h-[180px] ps-[20px] pb-[7px] flex flex-col justify-evenly'>
          <h4 className='w-[243px] h-[22px] text-[#989898]'>{heading}</h4>
          <p className='w-[243px] h-[60px] pb-[19px] border-b-[1px]  mt-[10px] mb-[15px] border-[#989898] font-semibold text-[#031d5a] '>
            {title}
          </p>
          <p className='w-[243] h-[28px] flex flex-row-reverse'>Free</p>
        </div>
      </div>
    </div>
  );
}
