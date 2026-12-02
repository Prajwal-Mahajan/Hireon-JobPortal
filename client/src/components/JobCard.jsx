import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div className="border border-gray-100 p-5 sm:p-6 shadow-sm hover:shadow-xl rounded-2xl transition-all duration-300 bg-white group flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-center ">
          <img className="h-8" src={assets.company_icon} alt="" />
        </div>
        <h4 className="font-bold text-lg sm:text-xl mt-4 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">{job.title}</h4>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-3">
          <span className="bg-slate-100 text-slate-600 font-mono text-[10px] uppercase tracking-wider font-semibold px-3 py-1 rounded-md">
            {job.location}
          </span>
          <span className="bg-indigo-50 text-indigo-600 font-mono text-[10px] uppercase tracking-wider font-semibold px-3 py-1 rounded-md">
            {job.level}
          </span>
        </div>
        <p
          className="text-gray-500 text-sm mt-4 leading-relaxed line-clamp-3"
          dangerouslySetInnerHTML={{ __html: job.description.slice(0, 150) }}
        ></p>
      </div>
      <div className="mt-4 flex flex-wrap gap-3 sm:gap-4 text-sm">
        <button
          onClick={() => {
            navigate(`/apply-job/${job._id}`);
            scrollTo(0, 0);
          }}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium px-4 sm:px-5 py-2 rounded-xl shadow-sm shadow-blue-500/30 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/40 transition-all duration-300 whitespace-nowrap"
        >
          Apply now
        </button>
        <button
          onClick={() => {
            navigate(`/apply-job/${job._id}`);
            scrollTo(0, 0);
          }}
          className="text-gray-600 font-medium border border-gray-300 hover:bg-gray-50 hover:text-gray-900 rounded-xl px-4 sm:px-5 py-2 transition-all duration-300 whitespace-nowrap"
        >
          Details
        </button>
      </div>
    </div>
  );
};

export default JobCard;
