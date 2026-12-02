import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const Dashboard = () => {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar for Recruiter Panel*/}
      <div className="shadow py-4">
        <div className="px-4 sm:px-5 flex justify-between items-center">
          <img
            onClick={(e) => navigate("/")}
            className="w-28 sm:w-36 cursor-pointer"
            src={assets.logo}
            alt=""
          />
          <div className="flex items-center gap-3">
            <p className="max-sm:hidden">Welcome, Prajwal</p>
            <div
              className="relative group"
              onClick={() => setShowProfileMenu((prev) => !prev)}
            >
              <img
                className="w-8 border rounded-full cursor-pointer"
                src={assets.company_icon}
                alt=""
              />
              <div
                className={`absolute ${
                  showProfileMenu ? "block" : "hidden"
                } group-hover:block top-0 right-0 z-10 text-black rounded pt-12`}
              >
                <ul className="list-none m-0 p-2 bg-white rounded-md border text-sm shadow">
                  <li onClick={() => navigate("/")} className="py-1 px-2 cursor-pointer pr-10">Logout</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 items-start">
        {/* Left Sidebar with option to add job, manage jobs, view applications*/}
        <div className="shrink-0 self-stretch border-r-2">
          <ul className="flex flex-col items-start pt-5 text-gray-800">
            <NavLink
              className={({ isActive }) =>
                `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${
                  isActive && "bg-blue-100 border-r-4 border-blue-500 "
                }`
              }
              to={"/dashboard/add-job"}
            >
              <img className="min-w-4" src={assets.add_icon} alt="" />
              <p className="max-sm:hidden whitespace-nowrap">Add Job</p>
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${
                  isActive && "bg-blue-100 border-r-4 border-blue-500 "
                }`
              }
              to={"/dashboard/manage-jobs"}
            >
              <img className="min-w-4" src={assets.home_icon} alt="" />
              <p className="max-sm:hidden whitespace-nowrap">Manage Jobs</p>
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${
                  isActive && "bg-blue-100 border-r-4 border-blue-500 "
                }`
              }
              to={"/dashboard/view-applications"}
            >
              <img className="min-w-4" src={assets.person_tick_icon} alt="" />
              <p className="max-sm:hidden whitespace-nowrap">View Applications</p>
            </NavLink>
          </ul>
        </div>

        <div className="flex-1 min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
