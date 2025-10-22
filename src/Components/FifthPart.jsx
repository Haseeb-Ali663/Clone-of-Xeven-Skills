import React from "react";

export default function FifthPart() {
  return (
    <div
      className='relative w-full h-[436px] flex items-center justify-center bg-cover bg-center'
      style={{
        backgroundImage: `url("https://miro.medium.com/0*EfkvjCOb8HA-dKNR")`,
      }}>
      {/* Overlay */}
      <div className='absolute inset-0 bg-[#0A1633]/80'></div>

      {/* Content */}
      <div className='relative z-10 text-center text-white w-[600px] px-6'>
        <h1 className='text-5xl font-bold mb-6 leading-tight'>
          It’s time to <span className='text-[#36B282]'>start</span> investing
          in yourself
        </h1>
        <p className='text-lg mb-8'>
          Online courses open the opportunity for learning to almost anyone,
          regardless of their scheduling commitments.
        </p>
        <button className='bg-[#36B282] hover:bg-[#2a8f69] text-white font-semibold px-8 py-3 rounded-lg transition-all'>
          Get started
        </button>
      </div>
    </div>
  );
}
