import { useState } from "react";
import LogoOne from "./logo";

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="flex flex-col w-full ">
      
      <div className="hidden md:flex justify-between items-center px-6 py-2 text-[16px] bg-[#111111] text-white ">
        <p className="flex gap-1 text-gray-500 ml-15">
          Don't miss our{" "}
          <span className="font-semibold underline cursor-pointer">
            holiday offer
          </span>{" "}
          - up to 50% Off!
        </p>

        <div className="flex gap-6">
          <i className="bi bi-facebook hover:text-red-500 cursor-pointer"></i>
          <i className="bi bi-twitter-x hover:text-red-500 cursor-pointer"></i>
          <i className="bi bi-instagram hover:text-red-500 cursor-pointer"></i>
          <i className="bi bi-envelope hover:text-red-500 cursor-pointer"></i>
          <i className="bi bi-telephone hover:text-red-500 cursor-pointer"></i>
        </div>
      </div>

     
      <div className="flex items-center justify-between px-6 py-5 md:px-10 ">
        
        <div className="w-[40%] sm:w-[25%] ml-11 md:w-[15%]">
          <LogoOne />
        </div>

      
        <ul className="hidden md:flex flex-row gap-8 font-bold text-[18px]">
          <li className="hover:text-red-500 cursor-pointer text-gray-900">
            Home
          </li>
          <li className="hover:text-red-500 cursor-pointer text-gray-500">
            Products
          </li>
          <li className="hover:text-red-500 cursor-pointer text-gray-500">
            Services
          </li>
          <li className="hover:text-red-500 cursor-pointer text-gray-500">
            About Us
          </li>
          <li className="hover:text-red-500 cursor-pointer text-gray-500">
            News
          </li>
          <li className="hover:text-red-500 cursor-pointer text-gray-500">
            Contact
          </li>
        </ul>

        
        <div className="hidden md:flex gap-8 text-gray-700">
          <i className="bi bi-search hover:text-red-500 cursor-pointer"></i>
          <i className="bi bi-person hover:text-red-500 cursor-pointer"></i>
          <i className="bi bi-bag hover:text-red-500 cursor-pointer"></i>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-3xl text-gray-800"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className={isMenuOpen ? "bi bi-x" : "bi bi-list"}></i>
        </button>
      </div>

      
      {isMenuOpen && (
        <div className="flex flex-col bg-white shadow-md md:hidden px-6 py-4">
          {/* Offer text (visible on mobile inside menu) */}
          <p className="text-gray-600 mb-4 text-[15px]">
            Don't miss our{" "}
            <span className="font-semibold underline cursor-pointer text-black">
              holiday offer
            </span>{" "}
            - up to 50% Off!
          </p>

          
          <ul className="flex flex-col gap-4 font-semibold text-gray-800 text-[17px]">
            <li className="hover:text-red-500 cursor-pointer">Home</li>
            <li className="hover:text-red-500 cursor-pointer">Products</li>
            <li className="hover:text-red-500 cursor-pointer">Services</li>
            <li className="hover:text-red-500 cursor-pointer">About Us</li>
            <li className="hover:text-red-500 cursor-pointer">News</li>
            <li className="hover:text-red-500 cursor-pointer">Contact</li>
          </ul>

          
          <div className="flex gap-5 mt-6 text-gray-600 text-[20px]">
            <i className="bi bi-facebook hover:text-red-500"></i>
            <i className="bi bi-twitter-x hover:text-red-500"></i>
            <i className="bi bi-instagram hover:text-red-500"></i>
            <i className="bi bi-envelope hover:text-red-500"></i>
            <i className="bi bi-telephone hover:text-red-500"></i>
          </div>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
