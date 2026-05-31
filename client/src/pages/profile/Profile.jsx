import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";
import {
  Mail,
  Briefcase,
  MapPin,
  Edit,
} from "lucide-react";

const Profile = () => {

  const { user } = useContext(AuthContext);

  return (

    <div className="min-h-screen bg-gray-100">

      {/* COVER SECTION */}
      <div className="relative h-72 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700">

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/20"></div>

      </div>

      {/* PROFILE CARD */}
      <div className="max-w-5xl mx-auto px-6">

        <div className="relative -mt-24 bg-white rounded-3xl shadow-2xl p-8">

          {/* TOP SECTION */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">

            {/* LEFT */}
            <div className="flex flex-col md:flex-row md:items-center gap-6">

              {/* PROFILE IMAGE */}
              <img
                src={user?.profilePhoto}
                alt="profile"
                className="w-40 h-40 rounded-full border-8 border-white shadow-xl object-cover"
              />

              {/* USER INFO */}
              <div>

                <h1 className="text-4xl font-bold text-gray-800">
                  {user?.name}
                </h1>

                <p className="text-lg text-gray-500 mt-2 capitalize flex items-center gap-2">
                  <Briefcase size={18} />
                  {user?.role}
                </p>

                <p className="text-gray-500 mt-2 flex items-center gap-2">
                  <Mail size={18} />
                  {user?.email}
                </p>

                <p className="text-gray-500 mt-2 flex items-center gap-2">
                  <MapPin size={18} />
                  Bhubaneswar, Odisha
                </p>

              </div>

            </div>

            {/* EDIT BUTTON */}
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition">

              <Edit size={18} />

              Edit Profile

            </button>

          </div>

          {/* DIVIDER */}
          <div className="border-t my-8"></div>

          {/* ABOUT SECTION */}
          <div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              About
            </h2>

            <p className="text-gray-600 leading-8">
              Passionate professional eager to learn,
              grow, and build impactful projects in
              technology and innovation.
            </p>

          </div>

          {/* SKILLS */}
          <div className="mt-10">

            <h2 className="text-2xl font-bold text-gray-800 mb-5">
              Skills
            </h2>

            <div className="flex flex-wrap gap-4">

              <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-medium">
                React
              </span>

              <span className="bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full font-medium">
                Node.js
              </span>

              <span className="bg-purple-100 text-purple-700 px-5 py-2 rounded-full font-medium">
                MongoDB
              </span>

              <span className="bg-pink-100 text-pink-700 px-5 py-2 rounded-full font-medium">
                JavaScript
              </span>

            </div>

          </div>

          {/* STATS */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">

            <div className="bg-gray-50 p-6 rounded-2xl shadow-sm">

              <h3 className="text-3xl font-bold text-blue-600">
                12
              </h3>

              <p className="text-gray-500 mt-2">
                Applied Jobs
              </p>

            </div>

            <div className="bg-gray-50 p-6 rounded-2xl shadow-sm">

              <h3 className="text-3xl font-bold text-indigo-600">
                5
              </h3>

              <p className="text-gray-500 mt-2">
                Interviews
              </p>

            </div>

            <div className="bg-gray-50 p-6 rounded-2xl shadow-sm">

              <h3 className="text-3xl font-bold text-purple-600">
                3
              </h3>

              <p className="text-gray-500 mt-2">
                Certificates
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};

export default Profile;