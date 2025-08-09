import React, { useEffect, useState } from "react";
import logo from "../assets/logo.svg";
import { assets } from "../assets/assets";

export default function Navbar() {
    const [showMobileMenu,setshowMobileMenu]=useState(false)
    useEffect(()=>{
        if (showMobileMenu) {
            document.body.style.overflow='hidden'
        }
        else{
            document.body.style.overflow='auto'
        }
        return () =>{
           document.body.style.overflow='auto'
        }
    },[showMobileMenu])
  return (
    <div className="absolute top-0 left-0 w-full z-10">
      <div className="container mx-auto  flex items-center justify-between py-6 px-6 md:px-20 lg:px-26 bg-transparent">
        <div className=" font-bold text-3xl flex gap-0 ">
          <img src={logo} alt="logo" />
          {/* <div className="text-2xl">Home Rental</div> */}
        </div>
        <ul className="menu text-lg font-normal hidden md:block space-x-4 text-[#ffffff]">
          <a href="">Home</a>
          <a href="">About</a>
          <a href="">Projects</a>
          <a href="">Testimonials</a>
        </ul>
        <button className="rounded-2xl hidden md:block  bg-[#ffffff] text-[#131313] px-4 py-2  contact-btn">
          Sign Up
        </button>
        <img onClick={()=>setshowMobileMenu(true)} src={assets.menu_icon} alt="menu" className="md:hidden block" />
      </div>

      {/* mobile menu  */}
      <div className={` md:hidden ${showMobileMenu? 'fixed w-full': 'w-0 h-0'} top-0 right-0 bottom-0 overflow-hidden bg-[#ffffff] transition-all`}>
        <div className="flex justify-end p-6">
            <img onClick={()=>setshowMobileMenu(false)} src={assets.cross_icon} alt="cross" className="img-cross w-6" />
        </div>
         <ul className="flex flex-col items-center gap-2 mt-8 px-5 text-lg font-medium">
            <a onClick={()=>setshowMobileMenu(false)}  href="#Header" className="rounded-full px-4 py-2 inline-block">Home</a>
            <a onClick={()=>setshowMobileMenu(false)} href="#About" className="rounded-full px-4 py-2 inline-block">About</a>
            <a onClick={()=>setshowMobileMenu(false)} href="#Projects" className="rounded-full px-4 py-2 inline-block">Projects</a>
            <a onClick={()=>setshowMobileMenu(false)} href="#Testimonials" className="rounded-full px-4 py-2 inline-block">Testimonials</a>
            {/* commit my branch */}
         </ul>
      </div>
    </div>
  );
}
