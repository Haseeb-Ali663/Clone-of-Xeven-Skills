import React from "react";
import CardForth from "../Elements/CardForth";

export default function ForthPart() {
  return (
    <div className='w-full h-[1590px] bg-white flex items-center justify-center'>
      <div className='w-[1170px] h-[1590px] pt-[50px] items-center flex justify-center '>
        <div className='w-[1150px] h-[1538px] p-2.5 flex  items-center flex-col'>
          <div className='w-full h-[90px] mb-[20px] flex justify-center items-center'>
            <h1 className='w-full h-[40px] flex justify-center text-5xl font-bold'>
              {" "}
              Our Teachers
            </h1>
          </div>
          <div className='grid grid-cols-4 gap-6 '>
            <CardForth
              Name={"Irfan Malik"}
              Title={"Blockchain Instructor"}
              ImageSrc={
                "https://xevenskills.com/wp-content/uploads/elementor/thumbs/irfan-qcyt7x3rgxjxpc41mfb22mwzwgqntewef9o5kjt16g.webp"
              }
            />
            <CardForth
              Name={"Dr.Sheraz Naseer"}
              Title={"Artificial Intelligence Instructor"}
              ImageSrc={
                "https://xevenskills.com/wp-content/uploads/elementor/thumbs/Dr.-Sheraz-Naseer-qd0woru5bwpza9qb3st001q7rxpq2qmcmg1vyji0jc.jpg"
              }
            />
            <CardForth
              Name={"Muhammad Haris"}
              Title={"Artificial Intelligence Instructor"}
              ImageSrc={
                "https://xevenskills.com/wp-content/uploads/elementor/thumbs/haris-qd0woru5bwpza9qb3st001q7rxpq2qmcmg1vyji0jc.jpg"
              }
            />
            <CardForth
              Name={"Aswad Ali"}
              Title={"React.js, Node.js Instructor"}
              ImageSrc={
                "https://xevenskills.com/wp-content/uploads/elementor/thumbs/aswad-qcyt7sekirdi3aavdv9x863oxjdtqxdqqmeq66001k.jpeg"
              }
            />
            <CardForth
              Name={"Shehryar Zaheer"}
              Title={"Android Instructor"}
              ImageSrc={
                "https://xevenskills.com/wp-content/uploads/elementor/thumbs/shahyer-qcyt7yzfulmick1bbg4b7mfx38he8t3v3iz4j3q8u0.jpeg"
              }
            />
            <CardForth
              Name={"Awais Sharafat"}
              Title={"OOP Instructor"}
              ImageSrc={
                "https://xevenskills.com/wp-content/uploads/elementor/thumbs/awias-qcyt7qiw53axg2dlougo36krqrn3bj6a2d3r7m2se0.jpeg"
              }
            />
            <CardForth
              Name={"Asad Sajjad"}
              Title={"PHP Laravel Instructor"}
              ImageSrc={
                "https://xevenskills.com/wp-content/uploads/elementor/thumbs/asad-qcyt7sekirdi3aavdv9x863oxjdtqxdqqmeq66001k.jpeg"
              }
            />
            <CardForth
              Name={"Farhan Aamir"}
              Title={"Frontend Instructor"}
              ImageSrc={
                "https://xevenskills.com/wp-content/uploads/elementor/thumbs/farhan-qcyt7sekirdi3aavdv9x863oxjdtqxdqqmeq66001k.jpeg"
              }
            />
            <CardForth
              Name={"Habib Ullah"}
              Title={"QA Automation Engineer"}
              ImageSrc={
                "https://xevenskills.com/wp-content/uploads/elementor/thumbs/habib-scaled-qcyt7yzfulmick1bbg4b7mfx38he8t3v3iz4j3q8u0.jpg"
              }
            />
            <CardForth
              Name={"Danish Hayat"}
              Title={"Video Editing and Animation"}
              ImageSrc={
                "https://xevenskills.com/wp-content/uploads/elementor/thumbs/danish-scaled-qcyt7qiw53axg2dlougo36krqrn3bj6a2d3r7m2se0.jpg"
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
