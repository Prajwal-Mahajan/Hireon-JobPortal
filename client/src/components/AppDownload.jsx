import React from "react";
import { assets } from "../assets/assets";

const AppDownload = () => {
  return (
    <div className="container px-4 sm:px-6 lg:px-10 2xl:px-20 mx-auto my-10 sm:my-20">
      <div className="relative bg-gradient-to-r from-violet-50 to-purple-50 p-6 sm:p-12 md:p-16 lg:p-20 xl:p-28 rounded-2xl sm:rounded-lg overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-2xl sm:text-4xl font-bold mb-6 sm:mb-8 max-w-md">
            Download Mobile App for Better Experience
          </h1>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <a href="#" className="inline-block">
              <img className="h-10 sm:h-12" src={assets.play_store} alt="" />
            </a>

            <a href="#" className="inline-block">
              <img className="h-10 sm:h-12" src={assets.app_store} alt="" />
            </a>
          </div>
        </div>
        <img
          className="absolute w-72 xl:w-80 right-4 lg:right-12 xl:right-24 bottom-0 max-lg:hidden"
          src={assets.app_main_img}
          alt=""
        />
      </div>
    </div>
  );
};

export default AppDownload;
