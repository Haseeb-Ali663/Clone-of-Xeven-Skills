import React from "react";

export default function Footer() {
  return (
    <footer className='bg-[#042D89] text-white py-12 px-8 font-sans'>
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10'>
        {/* Column 1 — Company Info */}
        <div>
          <h2 className='text-xl font-extrabold mb-4'>
            Company<span className='font-normal'> Logo</span>
          </h2>
          <p className='text-sm text-gray-200 leading-relaxed mb-6'>
            Xeven skills is a competent free online training platform. It is
            targeted at providing quality courses for free. Enroll in any course
            of your choice and enhance your knowledge.
          </p>

          {/* Social icons (simplified placeholders) */}
          <div className='flex space-x-3 text-lg'>
            {["f", "in", "o", "▶", "x"].map((icon, i) => (
              <a
                key={i}
                href='#'
                className='w-6 h-6 flex items-center justify-center rounded-full bg-[#1b2b4f] hover:bg-white hover:text-[#042D89] transition'>
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2 — Courses */}
        <div>
          <h3 className='text-lg font-bold mb-4 uppercase'>Courses</h3>
          <ul className='space-y-2 text-sm text-gray-200'>
            {[
              "Artificial Intelligence (AI) Free Basic Course",
              "Android App Development in Kotlin",
              "Full Stack Development & MERN Stack",
              "Basic PHP Laravel Development",
              "Introduction to Databases",
              "Introduction to QA Automation Testing",
              "Applications of Blockchain",
              "Learning Web Development (HTML5, CSS3, Bootstrap, JS)",
              "Video Editing and Animation",
            ].map((course, i) => (
              <li
                key={i}
                className='hover:text-[#36B282] transition duration-150 cursor-pointer'>
                {course}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Links */}
        <div>
          <h3 className='text-lg font-bold mb-4 uppercase'>Links</h3>
          <ul className='space-y-2 text-sm text-gray-200'>
            {[
              "Home",
              "About Us",
              "FAQs",
              "1-on-1 Appointment",
              "Online Appointment",
              "Contact Us",
            ].map((link, i) => (
              <li
                key={i}
                className='hover:text-[#36B282] transition duration-150 cursor-pointer'>
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 — Contact */}
        <div>
          <h3 className='text-lg font-bold mb-4 uppercase'>Contact</h3>
          <ul className='space-y-3 text-sm text-gray-200'>
            <li className='hover:text-[#36B282] transition cursor-pointer'>
              📍 15 Civic Center, D2 Block, Johar Town, Lahore, Pakistan
            </li>
            <li className='hover:text-[#36B282] transition cursor-pointer'>
              ✉ info@xevensolutions.com
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className='border-t border-gray-700 mt-10 pt-4 text-xs text-gray-400 flex flex-col md:flex-row justify-between items-center'>
        <p>© 2023 Xeven Skills</p>
        <a
          href='https://xevenskills.com'
          className='hover:text-white transition'>
          https://xevenskills.com
        </a>
      </div>
    </footer>
  );
}
