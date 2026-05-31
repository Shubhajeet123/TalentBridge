import { useState, useContext } from "react";
import { registerUser } from "../../services/authService";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthProvider";

const RegisterForm = () => {

  const navigate = useNavigate();

  const { setUser } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    profilePhoto: null,
  });

  const [loading, setLoading] = useState(false);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // HANDLE FILE CHANGE
  const handleFileChange = (e) => {

    setFormData({
      ...formData,
      profilePhoto: e.target.files[0],
    });

  };

  // HANDLE REGISTER
  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      // FORM DATA
      const sendData = new FormData();

      sendData.append("name", formData.name);
      sendData.append("email", formData.email);
      sendData.append("password", formData.password);
      sendData.append("role", formData.role);
      sendData.append(
        "profilePhoto",
        formData.profilePhoto
      );

      // API CALL
      const data = await registerUser(sendData);

      // SAVE USER
      setUser(data.user);

      toast.success(data.message);

      // REDIRECT
      navigate("/");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Registration failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl">

      <h2 className="text-4xl font-bold mb-2">
        Create Account
      </h2>

      <p className="text-gray-500 mb-8">
        Register to continue
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        {/* NAME */}
        <input
          type="text"
          name="name"
          value={formData.name}
          placeholder="Full Name"
          onChange={handleChange}
          required
          className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* EMAIL */}
        <input
          type="email"
          name="email"
          value={formData.email}
          placeholder="Email Address"
          onChange={handleChange}
          required
          className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* PASSWORD */}
        <input
          type="password"
          name="password"
          value={formData.password}
          placeholder="Password"
          onChange={handleChange}
          required
          minLength={6}
          className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* PROFILE PHOTO */}
        <input
          type="file"
          name="profilePhoto"
          accept="image/*"
          onChange={handleFileChange}
          required
          className="w-full border border-gray-300 p-4 rounded-xl outline-none"
        />

        {/* ROLE */}
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
        >

          <option value="student">
            Student
          </option>

          <option value="recruiter">
            Recruiter
          </option>

        </select>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-xl font-semibold hover:scale-[1.02] duration-300 disabled:opacity-50"
        >

          {
            loading
              ? "Creating Account..."
              : "Register"
          }

        </button>

      </form>

      <p className="mt-6 text-center text-gray-600">

        Already have an account?{" "}

        <Link
          to="/login"
          className="text-blue-600 font-semibold"
        >
          Login
        </Link>

      </p>

    </div>

  );

};

export default RegisterForm;