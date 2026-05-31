import express from "express";

import {
  createJob,
  getAllJobs,
  getSingleJob,
  updateJob,
  deleteJob,
} from "../controllers/jobController.js";

import { isAuthenticated } from "../middleware/authMiddleware.js";

import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();


// PUBLIC ROUTES
router.get("/", getAllJobs);

router.get("/:id", getSingleJob);


// RECRUITER ROUTES
router.post(
  "/create",
  isAuthenticated,
  authorizeRoles("recruiter", "admin"),
  createJob
);

router.put(
  "/update/:id",
  isAuthenticated,
  authorizeRoles("recruiter", "admin"),
  updateJob
);

router.delete(
  "/delete/:id",
  isAuthenticated,
  authorizeRoles("recruiter", "admin"),
  deleteJob
);

export default router;