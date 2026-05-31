import express from "express";

import {
  register,
  login,
  logout,
  getMyProfile,
} from "../controllers/authController.js";

import { isAuthenticated } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// REGISTER
router.post(
  "/register",
  upload.single("profilePhoto"),
  register
);

// PUBLIC ROUTES
router.post("/register", register);

router.post("/login", login);


// PROTECTED ROUTES
router.get("/me", isAuthenticated, getMyProfile);

router.get("/logout",isAuthenticated, logout);


export default router;