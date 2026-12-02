import React, { useState } from "react";
import { assets, viewApplicationsPageData } from "../assets/assets";

const ViewApplications = () => {
  const [openMenuIndex, setOpenMenuIndex] = useState(null);

  return (
    <div className="w-full mx-auto p-3 sm:p-4">
      <div className="overflow-x-auto">
        <table className="w-full max-w-4xl bg-white border border-gray-200 max-sm:text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2 px-2 sm:px-4 text-left">#</th>
              <th className="py-2 px-2 sm:px-4 text-left">User name</th>
              <th className="py-2 px-2 sm:px-4 text-left max-sm:hidden">Job Title</th>
              <th className="py-2 px-2 sm:px-4 text-left max-sm:hidden">Location</th>
              <th className="py-2 px-2 sm:px-4 text-left">Resume</th>
              <th className="py-2 px-2 sm:px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {viewApplicationsPageData.map((applicant, index) => (
              <tr key={index} className="text-gray-700">
                <td className="py-2 px-2 sm:px-4 border-b text-center">{index + 1}</td>
                <td className="py-2 px-2 sm:px-4 border-b">
                  <div className="flex items-center">
                    <img
                      className="w-10 h-10 rounded-full mr-3 max-sm:hidden shrink-0"
                      src={applicant.imgSrc}
                      alt=""
                    />
                    <span>{applicant.name}</span>
                  </div>
                </td>
                <td className="py-2 px-2 sm:px-4 border-b max-sm:hidden">
                  {applicant.jobTitle}
                </td>
                <td className="py-2 px-2 sm:px-4 border-b max-sm:hidden">
                  {applicant.location}
                </td>
                <td className="py-2 px-2 sm:px-4 border-b">
                  <a
                    href=""
                    target="_blank"
                    className="bg-blue-50 text-blue-400 px-2.5 sm:px-3 py-1 rounded inline-flex gap-1.5 sm:gap-2 items-center whitespace-nowrap"
                  >
                    Resume <img src={assets.resume_download_icon} alt="" />
                  </a>
                </td>

                <td className="py-2 px-2 sm:px-4 border-b relative">
                  <div className="relative inline-block text-left group">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenuIndex(openMenuIndex === index ? null : index)
                      }
                      className="text-gray-500 action-button px-2 py-1"
                    >
                      ...
                    </button>
                    <div
                      className={`z-10 ${
                        openMenuIndex === index ? "block" : "hidden"
                      } absolute right-0 top-full mt-1 w-32 bg-white border border-gray-200 rounded shadow group-hover:block`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenMenuIndex(null)}
                        className="block w-full text-left px-4 py-2 text-blue-500 hover:bg-gray-100"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenMenuIndex(null)}
                        className="block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewApplications;
