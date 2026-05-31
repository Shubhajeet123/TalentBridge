import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 50,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false,
    },

    role: {
      type: String,
      enum: ["student", "recruiter", "admin"],
      default: "student",
    },

    phone: {
      type: String,
      trim: true,
    },

    profilePhoto: {
  type: String,
  required: [true, "Profile photo is required"],
},

    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    resume: {
      type: String,
    },

    company: {
      type: String,
      trim: true,
    },

    companyLogo: {
      type: String,
    },

    bio: {
      type: String,
      maxlength: 500,
      trim: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    socialLinks: {
      linkedin: {
        type: String,
      },

      github: {
        type: String,
      },

      portfolio: {
        type: String,
      },
    },

    appliedJobs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job",
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model("User", userSchema);