import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="container px-4 sm:px-6 lg:px-10 2xl:px-20 mx-auto flex flex-wrap items-center justify-between gap-4 py-4 mt-12 sm:mt-20">
      <img className="w-28 sm:w-40" src={assets.logo} alt="" />
      <p className="w-full sm:w-auto sm:flex-1 sm:border-l sm:border-gray-400 sm:pl-4 text-xs sm:text-sm text-gray-500 text-center sm:text-left order-last sm:order-none">
        Copyright @PrajwalM | All right reserved.
      </p>
      <div className="flex gap-2.5">
        <img className="w-8 sm:w-9" src={assets.facebook_icon} alt="" />
        <img className="w-8 sm:w-9" src={assets.twitter_icon} alt="" />
        <img className="w-8 sm:w-9" src={assets.instagram_icon} alt="" />
      </div>
    </div>
  );
};

export default Footer;
