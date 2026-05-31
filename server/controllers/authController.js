// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import { User } from "../models/User.js";


// // GENERATE TOKEN
// const generateToken = (user) => {

//   return jwt.sign(
//     {
//       id: user._id,
//       role: user.role,
//     },
//     process.env.JWT_SECRET,
//     {
//       expiresIn: "7d",
//     }
//   );

// };


// // REGISTER
// const profilePhoto = req.file
//   ? `http://localhost:5000/uploads/${req.file.filename}`
//   : "";

// const user = await User.create({
//   name,
//   email,
//   password: hashedPassword,
//   role,
//   phone,
//   company,
//   profilePhoto,
// });

//     // CHECK EXISTING USER
//     const existingUser = await User.findOne({ email });

//     if (existingUser) {
//       return res.status(400).json({
//         success: false,
//         message: "User already exists",
//       });
//     }

//     // HASH PASSWORD
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // CREATE USER
//     const user = await User.create({
//       name,
//       email,
//       password: hashedPassword,
//       role,
//       phone,
//       company,
//     });

//     // TOKEN
//     const token = generateToken(user);

//     // COOKIE
//     res.cookie("token", token, {
//       httpOnly: true,
//       secure: false, // true in production
//       sameSite: "strict",
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//     });

//     res.status(201).json({
//       success: true,
//       message: "User registered successfully",
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//       },
//     });

//   } catch (error) {

//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });

//   }

// };


// // LOGIN
// export const login = async (req, res) => {

//   try {

//     const { email, password } = req.body;

//     // CHECK FIELDS
//     if (!email || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "Please provide email and password",
//       });
//     }

//     // FIND USER
//     const user = await User.findOne({ email }).select("+password");

//     if (!user) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid email or password",
//       });
//     }

//     // COMPARE PASSWORD
//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid email or password",
//       });
//     }

//     // TOKEN
//     const token = generateToken(user);

//     // COOKIE
//     res.cookie("token", token, {
//       httpOnly: true,
//       secure: false, // true in production
//       sameSite: "strict",
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//     });

//     res.status(200).json({
//       success: true,
//       message: "Login successful",
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//         profilePhoto: user.profilePhoto,
//       },
//     });

//   } catch (error) {

//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });

//   }

// };


// // LOGOUT
// export const logout = async (req, res) => {

//   try {

//     res.cookie("token", "", {
//       expires: new Date(0),
//       httpOnly: true,
//     });

//     res.status(200).json({
//       success: true,
//       message: "Logged out successfully",
//     });

//   } catch (error) {

//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });

//   }

// };


// // GET MY PROFILE
// export const getMyProfile = async (req, res) => {

//   try {

//     const user = await User.findById(req.user.id);

//     res.status(200).json({
//       success: true,
//       user,
//     });

//   } catch (error) {

//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });

//   }

// };


import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

// GENERATE TOKEN
const generateToken = (user) => {

  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );

};

// REGISTER
export const register = async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      role,
      phone,
      company,
    } = req.body;

    // CHECK EXISTING USER
    const existingUser = await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({
        success: false,
        message: "User already exists",
      });

    }

    // HASH PASSWORD
    const hashedPassword =
      await bcrypt.hash(password, 10);

    // PROFILE PHOTO
    const profilePhoto = req.file
      ? `http://localhost:5000/uploads/${req.file.filename}`
      : "";

    // CREATE USER
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      phone,
      company,
      profilePhoto,
    });

    // TOKEN
    const token = generateToken(user);

    // COOKIE
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // RESPONSE
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profilePhoto: user.profilePhoto,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// LOGIN
export const login = async (req, res) => {

  try {

    const { email, password } = req.body;

    // CHECK FIELDS
    if (!email || !password) {

      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });

    }

    // FIND USER
    const user = await User.findOne({ email })
      .select("+password");

    if (!user) {

      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });

    }

    // COMPARE PASSWORD
    const isMatch =
      await bcrypt.compare(password, user.password);

    if (!isMatch) {

      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });

    }

    // TOKEN
    const token = generateToken(user);

    // COOKIE
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // RESPONSE
    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profilePhoto: user.profilePhoto,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// LOGOUT
export const logout = async (req, res) => {

  try {

    res.cookie("token", "", {
      expires: new Date(0),
      httpOnly: true,
    });

    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// GET MY PROFILE
export const getMyProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user.id);

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};