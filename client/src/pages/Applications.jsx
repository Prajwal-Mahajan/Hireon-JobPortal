import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { assets, jobsApplied } from "../assets/assets";
import moment from "moment";
import Footer from "../components/Footer";

const Applications = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [resume, setResume] = useState(null);

  return (
    <>
      <Navbar />
      <div className="container px-4 sm:px-6 lg:px-10 min-h-[65vh] 2xl:px-20 mx-auto my-6 sm:my-10">
        <h2 className="text-xl font-semibold">Your Resume</h2>
        <div className="flex flex-wrap items-center gap-2 mb-6 mt-3">
          {isEdit ? (
            <>
              <label className="flex flex-wrap items-center gap-2 cursor-pointer" htmlFor="resumeUpload">
                <p className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg max-w-[200px] sm:max-w-xs truncate">
                  {resume ? resume.name : "Select Resume"}
                </p>
                <input
                  id="resumeUpload"
                  onChange={(e) => setResume(e.target.files[0])}
                  accept="application/pdf"
                  type="file"
                  hidden
                />
                <img src={assets.profile_upload_icon} alt="" />
              </label>
              <button
                onClick={(e) => setIsEdit(false)}
                className="bg-green-100 border border-green-400 rounded-lg px-4 py-2"
              >
                Save
              </button>
            </>
          ) : (
            <div className="flex gap-2">
              <a
                className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg"
                href="#"
                onClick={(e) => { e.preventDefault(); }}
              >
                Resume
              </a>
              <button
                onClick={() => setIsEdit(true)}
                className="text-gray-500 border border-gray-300 rounded-lg px-4 py-2"
              >
                Edit
              </button>
            </div>
          )}
        </div>
        <h2 className="text-xl font-semibold mb-4">Jobs Applied</h2>
        <div className="overflow-x-auto border rounded-lg">
          <table className="min-w-full bg-white max-sm:text-sm">
            <thead>
              <tr>
                <th className="py-3 px-3 sm:px-4 border-b text-left">Company</th>
                <th className="py-3 px-3 sm:px-4 border-b text-left">Job Title</th>
                <th className="py-3 px-3 sm:px-4 border-b text-left max-sm:hidden">
                  location
                </th>
                <th className="py-3 px-3 sm:px-4 border-b text-left max-sm:hidden">
                  Date
                </th>
                <th className="py-3 px-3 sm:px-4 border-b text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {jobsApplied.map((job, index) =>
                true ? (
                  <tr key={index}>
                    <td className="py-3 px-3 sm:px-4 border-b">
                      <div className="flex items-center gap-2">
                        <img className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" src={job.logo} alt="" />
                        <span>{job.company}</span>
                      </div>
                    </td>
                    <td className="py-2 px-3 sm:px-4 border-b">{job.title}</td>
                    <td className="py-2 px-3 sm:px-4 border-b max-sm:hidden">
                      {job.location}
                    </td>
                    <td className="py-2 px-3 sm:px-4 border-b max-sm:hidden">
                      {moment(job.date).format("ll")}
                    </td>
                    <td className="py-2 px-3 sm:px-4 border-b">
                      <span
                        className={`${
                          job.status === "Accepted"
                            ? "bg-green-100"
                            : job.status === "Rejected"
                            ? "bg-red-100"
                            : "bg-blue-100"
                        } px-3 sm:px-4 py-1.5 rounded text-xs sm:text-sm inline-block whitespace-nowrap`}
                      >
                        {job.status}
                      </span>
                    </td>
                  </tr>
                ) : null
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Applications;
