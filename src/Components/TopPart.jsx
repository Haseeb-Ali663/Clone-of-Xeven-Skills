import React, { useState, useRef } from "react";

export default function TopPart() {
  // State for each dropdown
  const [openDropdown, setOpenDropdown] = useState(null);
  const timeoutRef = useRef(null);

  const handleMouseEnter = (menu) => {
    clearTimeout(timeoutRef.current);
    setOpenDropdown(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenDropdown(null), 100); // 0.1 sec delay
  };

  return (
    <div className='relative w-full h-[650px]'>
      {/* Background image */}
      <div
        className='absolute inset-0 bg-[url("./assets/photo.avif")] bg-cover bg-center'
        style={{ zIndex: 0 }}></div>

      {/* Blue overlay */}
      <div
        className='absolute inset-0 bg-[#203F7D]/60'
        style={{ zIndex: 1 }}></div>

      {/* Header */}
      <header className='relative z-50 flex justify-between px-[100px] h-[80px] items-center border-b-1 border-[#ffffff38]'>
        <div className='text-3xl font-bold text-[#00C691]'>Logo</div>

        <div className='flex items-center justify-center'>
          <ul className='flex gap-4 px-3.5 font-semibold text-sm text-white'>
            <li className='hover:text-[#00C691] '>HOME</li>

            {/* COURSES Dropdown */}
            <li
              className='relative cursor-pointer'
              onMouseEnter={() => handleMouseEnter("courses")}
              onMouseLeave={handleMouseLeave}>
              <span className='hover:text-[#00C691]'>
                COURSES <span className='text-[10px]'>▼</span>
              </span>

              {openDropdown === "courses" && (
                <ul className='absolute border-t-4 border-[#00c691] left-0 mt-[26px] w-60 bg-white shadow-lg z-50 transition-all duration-300 opacity-100'>
                  {[
                    "Free Artificial Intelligence Learning Course",
                    "Android App Development in Kotlin",
                    "Full Stack Development & MERN Stack",
                    "Basic PHP Laravel Development",
                    "Introduction to Databases",
                    "Introduction to QA Automation Testing",
                    "Applications of Blockchain",
                    "Video Editing and Animation",
                    "Learning Web Development using HTML5 CSS3 Bootstrap and JS",
                  ].map((course, i) => (
                    <li
                      key={i}
                      className='px-4 py-2 text-black font-normal hover:text-[#00C691] cursor-pointer'>
                      {course}
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li className='hover:text-[#00C691]'>HOPE TO SKILL</li>
            <li className='hover:text-[#00C691]'>ABOUT US</li>

            {/* FAQS Dropdown */}
            <li
              className='relative cursor-pointer'
              onMouseEnter={() => handleMouseEnter("faqs")}
              onMouseLeave={handleMouseLeave}>
              <span className='hover:text-[#00C691]'>
                FAQS <span className='text-[10px]'>▼</span>
              </span>

              {openDropdown === "faqs" && (
                <ul className='absolute border-t-4 border-[#00c691] left-0 mt-[26px] w-60 bg-white shadow-lg z-50 transition-all duration-300 opacity-100'>
                  {["FAQs", "Q & A"].map((faq, i) => (
                    <li
                      key={i}
                      className='px-4 py-2 text-black font-normal hover:text-[#00C691] cursor-pointer'>
                      {faq}
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li className='hover:text-[#00C691]'>CONTACT US</li>

            {/* APPOINTMENTS Dropdown */}
            <li
              className='relative cursor-pointer'
              onMouseEnter={() => handleMouseEnter("appointments")}
              onMouseLeave={handleMouseLeave}>
              <span className='hover:text-[#00C691]'>
                APPOINTMENTS <span className='text-[10px]'>▼</span>
              </span>

              {openDropdown === "appointments" && (
                <ul className='absolute border-t-4 border-[#00c691] left-0 mt-[26px] w-60 bg-white shadow-lg z-50 transition-all duration-300 opacity-100'>
                  {["1-on-1 Appointment", "Online Appointment"].map(
                    (item, i) => (
                      <li
                        key={i}
                        className='px-4 py-2 text-black font-normal hover:text-[#00C691] cursor-pointer'>
                        {item}
                      </li>
                    )
                  )}
                </ul>
              )}
            </li>
          </ul>

          <button className='bg-white w-[100px] h-[40px] rounded-sm border-2 text-[#00C691] font-bold ml-5 hover:text-black'>
            LOGIN
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className='relative z-10 flex flex-col items-center justify-center text-center text-white h-[570px] px-4 w-[650px] mx-auto font-bold pt-[250px]'>
        <h1 className='text-5xl'>
          Accelerate Your Skills With Emerging Tech Courses
        </h1>
        <p className='text-[#00C691] text-2xl py-8'>
          Stay ahead of the curve, master tomorrow's technology today with our
          courses!
        </p>
        <button className='bg-[#0092FF] w-[100px] h-[40px] rounded-sm text-white font-bold ml-5 hover:bg-[#0077ff]'>
          LOGIN
        </button>
      </div>
    </div>
  );
}
