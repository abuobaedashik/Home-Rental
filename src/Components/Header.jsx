import React from "react";
import Navbar from "./Navbar";
import HeaderImage from "../assets/header_img.png";
const Header = () => {
  return (
    <div
      className="min-h-screen mb-4  w-full bg-cover object-cover flex items-center overflow-hidden"
      style={{ backgroundImage: `url(${HeaderImage})` }}
    >
      <Navbar />
      {/* header text and button */}
      <div className="header container mx-auto text-center py-4 px-8 md:px-20 lg:py-32">
        <h2 className="text-5xl sm:text-6xl inline-block md:text-[82px] font-semibold max-w-3xl pt-20  text-[#ffffff] py-4">
          Explore homes that fit your dreams
        </h2>
        <div className="buttons flex items-center justify-center gap-5 mt-16">
          <div className="button1 border border-[#ffffff] px-8 py-3 rounded text-[#ffffff]">Projects</div>
          <div className="button2 bg-[#3B82F6] px-8 py-3 rounded text-[#ffffff]">Contact Us</div>
        </div>
      </div>
    </div>
  );
};

export default Header;
