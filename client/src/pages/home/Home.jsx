
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";

const Home = () => {
  return (
    <>
     

      {/* HERO SECTION */}
      <section className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 flex items-center px-10">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT CONTENT */}
          <div>

            <h1 className="text-6xl font-bold leading-tight text-gray-800">
              Find Your <span className="text-blue-600">Dream Job</span> With TalentBridge
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              Discover thousands of jobs from top companies and build your career with confidence.
            </p>

            {/* SEARCH BOX */}
            <div className="bg-white shadow-xl rounded-2xl p-4 mt-10 flex flex-col md:flex-row gap-4">

              {/* Job Search */}
              <div className="flex items-center gap-3 border rounded-xl px-4 py-3 flex-1">
                <FaSearch className="text-blue-600" />
                <input
                  type="text"
                  placeholder="Job title or keyword"
                  className="outline-none w-full"
                />
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 border rounded-xl px-4 py-3 flex-1">
                <FaMapMarkerAlt className="text-blue-600" />
                <input
                  type="text"
                  placeholder="Location"
                  className="outline-none w-full"
                />
              </div>

              {/* Button */}
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition duration-300">
                Search
              </button>

            </div>

            {/* STATS */}
            <div className="flex gap-10 mt-10">

              <div>
                <h2 className="text-3xl font-bold text-blue-600">10K+</h2>
                <p className="text-gray-600">Active Jobs</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-blue-600">500+</h2>
                <p className="text-gray-600">Companies</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-blue-600">15K+</h2>
                <p className="text-gray-600">Candidates</p>
              </div>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">

            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt="Job Portal"
              className="rounded-3xl shadow-2xl w-full max-w-lg object-cover"
            />

          </div>

        </div>

      </section>
    </>
  );
};

export default Home;