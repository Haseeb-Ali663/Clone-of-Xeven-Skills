import React from "react";
import CardThird from "../Elements/CardThird";

export default function ThirdPart() {
  return (
    <div className='w-full h-[760px] bg-[#042D89]'>
      <div className='w-full h-[ 198px] flex justify-center items-center'>
        {" "}
        <div className='w-[700px] h-[178px] flex justify-center items-center  text-white'>
          {" "}
          <div className='w-full h-[101px] mb-[20px] flex  justify-center items-center'>
            {" "}
            <h2 className='mb-[30px] text-5xl'>Our Courses</h2>
          </div>
        </div>
      </div>
      <div className='flex justify-center'>
        <CardThird
          title={"Artificial Intelligence (AI) Free Advance Course Batch 02"}
          imageSrc={
            "https://xevenskills.com/wp-content/uploads/2023/11/batch-2-ai-869x439.jpg"
          }
        />
        <CardThird
          heading={"Artificial Intelligence"}
          title={"Free Artificial Intelligence Learning Course"}
          imageSrc={
            "	https://xevenskills.com/wp-content/uploads/2023/09/AI-869x439.jpg"
          }
        />
        <CardThird
          heading={"Blockchain"}
          title={"Applications of Blockchain"}
          imageSrc={
            "	https://xevenskills.com/wp-content/uploads/2021/02/Blockchain-1-869x439.jpg"
          }
        />
        <CardThird
          heading={"Video Editing"}
          title={"Video Editing and Animation"}
          imageSrc={
            "https://xevenskills.com/wp-content/uploads/2023/03/video-editing-1-869x439.jpg"
          }
        />
      </div>
      <div className='w-full h-[80px] flex justify-center items-center'>
        <button className='w-[150px] h-[56px] px-[25px] py-[18px] mt-[30px] bg-[#3c5fd3] text-white font-bold items-center rounded-md hover:bg-[#3252B9]'>
          LOAD MORE
        </button>
      </div>
    </div>
  );
}
