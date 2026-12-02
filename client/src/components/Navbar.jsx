import React from "react";
import { assets } from "../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user } = useUser();

  const navigate = useNavigate();
  const { setShowRecruiterLogin } = useContext(AppContext);

  return (
    <div className="shadow py-4">
      <div className="container px-4 sm:px-6 lg:px-10 2xl:px-20 mx-auto flex justify-between items-center gap-2">
        <img
          onClick={() => navigate("/")}
          className="cursor-pointer w-28 sm:w-auto shrink-0"
          src={assets.logo}
          alt="HireON"
        />
        {user ? (
          <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-base min-w-0">
            <Link to={"/applications"} className="whitespace-nowrap">Applied Jobs</Link>
            <p className="max-sm:hidden"> | </p>
            <p className="max-sm:hidden truncate max-w-[140px] md:max-w-xs">
              Hi, {user.firstName + " " + user.lastName}
            </p>
            <UserButton />
          </div>
        ) : (
          <div className="flex items-center gap-3 sm:gap-4 max-sm:text-xs">
            <button
              onClick={(e) => setShowRecruiterLogin(true)}
              className="text-gray-600 whitespace-nowrap"
            >
              Recruiter Login
            </button>
            <button
              onClick={(e) => openSignIn()}
              className="bg-blue-600 text-white px-4 sm:px-9 py-2 rounded-full whitespace-nowrap"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
