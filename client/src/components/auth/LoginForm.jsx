import { useState, useContext } from "react";
import { loginUser } from "../../services/authService";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthProvider";

const LoginForm = () => {

  const navigate = useNavigate();

  const { setUser } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // HANDLE LOGIN
  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const data = await loginUser(formData);

      // SAVE USER IN CONTEXT
      setUser(data.user);

      toast.success(data.message);

      navigate("/");

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Login failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl">

      <h2 className="text-4xl font-bold mb-2">
        Welcome Back
      </h2>

      <p className="text-gray-500 mb-8">
        Login to continue
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">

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
          className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-xl font-semibold hover:scale-[1.02] duration-300 disabled:opacity-50"
        >
          {
            loading ? "Logging in..." : "Login"
          }
        </button>

      </form>

      <p className="mt-6 text-center text-gray-600">

        Don’t have an account?{" "}

        <Link
          to="/register"
          className="text-blue-600 font-semibold"
        >
          Register
        </Link>

      </p>

    </div>
  );
};

export default LoginForm;