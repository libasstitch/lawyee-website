import React from "react";

import Container from "../../Layouts/Container/Container.jsx";
import Lawyee from "../../../assets/lawyee.svg";
import Lawyeegroup from "../../../assets/lawyeegroup.svg";

import { FaCertificate, FaUsers, FaIndustry, FaShieldAlt, FaImages, FaBriefcase, FaQuestionCircle, FaSignInAlt, FaEnvelope, FaUserCheck, FaKey, FaEye, FaEyeSlash, FaRegPaperPlane, FaTshirt, FaInstagram, FaTwitter, FaLinkedinIn, FaWhatsapp, } from "react-icons/fa";

import { FcGoogle } from "react-icons/fc";
import { MdKey } from "react-icons/md";
import { GiBlackBook, GiFactory, GiClothes } from "react-icons/gi";



const Navbar = () => {

  return (
    <nav className="sticky top-[48px] z-40 w-full border-b border-gray-200 bg-[#e9eefb]">
      <Container>
        <div className="flex items-center justify-between py-1.5">

          <div className="flex items-center gap-2 cursor-pointer"> <img src={Lawyee} alt="Lawyee Logo" className="h-12 w-auto" /> <div className="flex flex-col leading-tight"> <span className="text-md text-[#202124] font-medium"> Lawyee Apparel </span> <span className="text-xs text-center mt-1 text-[#202124]"> লয়ী অ্যাপারেল </span> </div> </div>

          {/* Middle - Navigation Menu */}
          <div className="hidden lg:flex items-center gap-8">

            <a href="#" className="text-[#202124] hover:underline transition duration-200" > About Us </a>
            <a href="#" className="text-[#202124] hover:underline transition duration-200" > Products </a>
            <a href="#" className="text-[#202124] hover:underline transition duration-200" > Factory </a>
            <a href="#" className="text-[#202124] hover:underline transition duration-200" > Infrastructure </a>
            <a href="#" className="text-[#202124] hover:underline transition duration-200" > Gallery </a>
            <a href="#" className="text-[#202124] hover:underline transition duration-200" > Contact Us </a>

            {/* MORE DROPDOWN */}
            <div className="relative group">

              <button className="flex items-center gap-1 text-[#202124] hover:underline transition duration-200">
                More
              </button>

              {/* Dropdown */}
              <div className="absolute top-full left-0 mt-3 w-60 bg-white shadow-xl rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">

                <a href="/company-profile" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 text-sm text-[#202124]" > <GiBlackBook className="text-base" /> Company Profile </a>

                <a href="#" className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 text-sm text-[#202124]" > <FaCertificate className="text-base" /> Certifications </a>

                <a href="#" className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 text-sm text-[#202124]" > <FaUsers className="text-base" /> Our Clients </a>

                <a href="#" className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 text-sm text-[#202124]" > <FaIndustry className="text-base" /> Production Capacity </a>

                <a href="#" className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 text-sm text-[#202124]" > <FaShieldAlt className="text-base" /> Compliance & Audit </a>

                <a href="#" className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 text-sm text-[#202124]" > <FaImages className="text-base" /> Factory Gallery </a>

                <a href="#" className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 text-sm text-[#202124]" > <FaBriefcase className="text-base" /> Career </a>

                <a href="#" className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 text-sm text-[#202124]" > <FaQuestionCircle className="text-base" /> FAQ </a>

              </div>

            </div>

          </div>

          
          {/* Right Side - Login Button */}
          <div className="flex items-center">

  {/* RIGHT SIDE */}
              <div className="flex items-center gap-3 relative">
  
                {/* Social Dropdown */}
                <div className="relative group">
  
                   <button className="flex items-center gap-2 px-1 py-1 text-sm text-[#202124] outline-1 rounded-md transition duration-200" > <GiFactory size={15} /> <span>Lawyee Group</span> </button> 
  
                  {/* Dropdown Menu */}
                  <div className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden">
  
                    <a href="https://libasstitchbd.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-sm" > <FaTshirt /> Libas Stitch </a>

                    <a href="https://www.instagram.com/bctti_bd" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-sm" > <GiClothes /> Maria Attires </a> 

                    
  
                  </div>
  
                </div>
  
  
  
              </div>

</div>
          
        </div>
      </Container>
    </nav>
  );
};

export default Navbar;