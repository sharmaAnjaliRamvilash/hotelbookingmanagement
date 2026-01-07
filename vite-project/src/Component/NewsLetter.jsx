import React from "react";
import { assets } from "../assets/assets";

function NewsLetter() {
  return (
    <div className="flex flex-col text-white rounded-2xl my-30 md:py-16 lg:mx-auto max-2 w-full  max-w-5xl max-2 px-4 py-12 bg-slate-700  lg:py-24 lg:w-full">
      <div className="flex flex-col justify-center text-center items-center">
        <h1 className="text-4xl  md:text-[40px]">Stay insipred</h1>
        <p className="text-sm md:text-base text-slate-200 mt-3">
          Join our NewsLetter and be the get new news up to get tourself update
          for exclusive offer and inspiration
        </p>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6">
        <input type="text" className="px-5 py-3 bg-slate-400 border-none outline-none rounded max-w-66 w-full text-slate-700" placeholder="Enter your email" />
        <button className="active:scale-105 cursor-pointer  flex items-center justify-center text-center rounded group bg-black px-4 md:px-7 py-3  gap-2 transition-all">
            Subscribe
            <img src={assets.arrowIcon} alt=""  className="w-3.5 transition-all  invert  group-hover:translate-x-1"/>
        </button>
      </div>
    </div>
  );
}

export default NewsLetter;
