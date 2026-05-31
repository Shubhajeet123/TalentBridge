import { Routes, Route } from "react-router-dom";

import Navbar from "../components/navbar/Navbar";

import Home from "../pages/home/Home";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Profile from "../pages/profile/Profile";

import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {

  return (
    <>

      {/* NAVBAR */}
      <Navbar />

      {/* ROUTES */}
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* PROTECTED ROUTES */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

      </Routes>

    </>
  );
};

export default AppRoutes;