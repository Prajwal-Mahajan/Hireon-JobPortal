import React, { useContext, useRef } from "react";
import { assets } from '../assets/assets';
import { AppContext } from "../context/AppContext";

const Hero = () => {


 const {setSearchFilter, setIsSearched} = useContext(AppContext);
   const titleRef = useRef(null);
   const locationRef = useRef(null);
    
   const onSearch = () => {

      setSearchFilter({
        title: titleRef.current.value,
        location : locationRef.current.value
      });
      setIsSearched(true)
      
 

   }



     return (
    <div className="container px-4 sm:px-6 lg:px-10 2xl:px-20 mx-auto my-5 sm:my-8">
      <div className="bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-900 text-white py-9 sm:py-12 lg:py-14 px-4 sm:px-6 text-center rounded-3xl shadow-2xl relative overflow-hidden">
        {/* Subtle background tech grid pattern (CSS hack) */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50"></div>
        <div className="relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4 tracking-tight leading-tight">
            Find & Apply to Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Dream Job</span>
            <br className="hidden sm:block" /> Across 4,000+ Open Roles
          </h2>
          <p className="mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base text-indigo-100 font-light px-1 sm:px-5 leading-relaxed">
            The ultimate job hunting platform. Browse verified listings, apply instantly, and land your next big career opportunity today.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearch();
            }}
            className="flex flex-col sm:flex-row items-center justify-between bg-white rounded-2xl text-gray-700 max-w-2xl p-2 mx-1 sm:mx-auto shadow-xl shadow-indigo-900/20 ring-4 ring-white/10"
          >
            <div className="flex items-center w-full sm:flex-1 sm:min-w-0 px-3 sm:px-4 py-2 border-b sm:border-b-0 sm:border-r border-gray-200">
              <img className="h-5 opacity-50 shrink-0" src={assets.search_icon} alt="" />
              <input
                type="text"
                placeholder="Search for Jobs"
                className="text-base sm:text-sm p-2 rounded outline-none w-full min-w-0 bg-transparent font-medium"
                ref={titleRef}
              />
            </div>
            <div className="flex items-center w-full sm:flex-1 sm:min-w-0 px-3 sm:px-4 py-2">
              <img className="h-5 opacity-50 shrink-0" src={assets.location_icon} alt="" />
              <input
                type="text"
                placeholder="Location"
                className="text-base sm:text-sm p-2 rounded outline-none w-full min-w-0 bg-transparent font-medium"
                ref={locationRef}
              />
            </div>
            <button type="submit" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 px-6 lg:px-8 py-3 rounded-xl text-white font-semibold shadow-md sm:m-1 mt-2 sm:mt-1 shrink-0">
              Search
            </button>
          </form>
        </div>
    </div>
    <div className="border border-gray-100 bg-white shadow-xl shadow-gray-200/50 mt-6 sm:mt-8 p-5 sm:p-8 rounded-3xl flex flex-col lg:flex-row items-center justify-center gap-5 sm:gap-8 lg:gap-12 transition-all duration-300 hover:shadow-2xl hover:shadow-gray-200/60">
      <p className="font-semibold text-gray-400 text-xs sm:text-sm tracking-wider uppercase whitespace-nowrap">
        Trusted By Top Employers
      </p>
      <div className="flex justify-center gap-5 sm:gap-8 lg:gap-12 flex-wrap items-center">
        <img className="h-5 sm:h-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" src={assets.microsoft_logo} alt="Microsoft" />
        <img className="h-5 sm:h-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" src={assets.walmart_logo} alt="Walmart" />
        <img className="h-5 sm:h-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" src={assets.accenture_logo} alt="Accenture" />
        <img className="h-5 sm:h-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" src={assets.samsung_logo} alt="Samsung" />
        <img className="h-5 sm:h-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" src={assets.amazon_logo} alt="Amazon" />
        <img className="h-5 sm:h-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" src={assets.adobe_logo} alt="Adobe" />
        <img className="h-5 sm:h-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" src={assets.google} alt="Google" />
      </div>
    </div>
  </div>
  );

}


export default Hero;
