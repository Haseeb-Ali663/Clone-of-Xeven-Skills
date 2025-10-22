import React from "react";
import Card from "../Elements/Card";
import circleImg1 from "../assets/1circle.webp";
import circleImg2 from "../assets/2circle.webp";
import circleImg3 from "../assets/3circle.webp";

export default function MiddlePart() {
  return (
    <div className='w-full h-[600px] '>
      <div className='flex flex-col justify-center items-center  '>
        <h1 className='h-[100px]  w-full items-center flex justify-center text-4xl mt-20'>
          How it works?
        </h1>
        <div className='flex gap-4'>
          <Card
            imageSrc={circleImg1}
            title='Sign up'
            description='A quick and easy registration process to get you started on your learning journey.'
          />
          <Card
            imageSrc={circleImg2}
            title='Select course '
            description='Choose a course of your choice and get the complete details on its page.'
          />
          <Card
            imageSrc={circleImg3}
            title='Start Learning'
            description="It's the perfect start to build your knowledge and head towards success"
          />
        </div>
      </div>
    </div>
  );
}
