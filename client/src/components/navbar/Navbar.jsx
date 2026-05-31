import { Link, useNavigate } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const Navbar = () => {

  const { user, logout } = useContext(AuthContext);

  const navigate = useNavigate();

  // HANDLE LOGOUT
  const handleLogout = async () => {

    await logout();

    navigate("/login");

  };

  return (
    <nav className="w-full bg-white px-10 py-5 flex items-center justify-between shadow-sm">

      {/* LOGO */}
      <Link to="/" className="flex items-center gap-3">

        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center shadow-lg">

          <BriefcaseBusiness className="text-white w-6 h-6" />

        </div>

        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-purple-600 bg-clip-text text-transparent">
          TalentBridge
        </h1>

      </Link>

      {/* NAV LINKS */}
      <div className="hidden md:flex gap-10 text-gray-500 font-medium">

        <Link
          to="/"
          className="hover:text-purple-600 transition duration-300"
        >
          Home
        </Link>

        <Link
          to="/jobs"
          className="hover:text-purple-600 transition duration-300"
        >
          Jobs
        </Link>

        <Link
          to="/companies"
          className="hover:text-purple-600 transition duration-300"
        >
          Companies
        </Link>

        <Link
          to="/about"
          className="hover:text-purple-600 transition duration-300"
        >
          About
        </Link>

      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4">

        {
          user ? (
            <>
              {/* PROFILE */}
              <Link
                to="/profile"
                className="flex items-center gap-3"
              >

                <img
                  src={user.profilePhoto}
                  alt="profile"
                  className="w-11 h-11 rounded-full object-cover border-2 border-purple-500"
                />

                <div className="hidden md:block">

                  <h3 className="font-semibold text-gray-800">
                    {user.name}
                  </h3>

                  <p className="text-sm text-gray-500 capitalize">
                    {user.role}
                  </p>

                </div>

              </Link>

              {/* LOGOUT BUTTON */}
              <button
                onClick={handleLogout}
                className="px-5 py-2 rounded-full bg-red-500 text-white font-semibold hover:bg-red-600 transition duration-300"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* LOGIN */}
              <Link
                to="/login"
                className="px-6 py-2 rounded-full border border-purple-500 text-purple-600 font-semibold hover:bg-purple-50 transition duration-300"
              >
                Login
              </Link>

              {/* REGISTER */}
              <Link
                to="/register"
                className="px-6 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transition duration-300"
              >
                Sign Up
              </Link>
            </>
          )
        }

      </div>

    </nav>
  );
};

export default Navbar;