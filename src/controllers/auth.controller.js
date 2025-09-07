import CustomError from "../middleware/error-handler.middleware.js";
import User from "../models/user.models.js";
import { compare_password, hash_password } from "../utils/bcrypt.utils.js";
import { upload_file } from "../utils/cloudinary.utils.js";
import {
  passwordChangedEmail,
  sendAccountRegisteredEmail,
} from "../utils/email.utils.js";
import { generate_jwt_token } from "../utils/jwt.utils.js";

//* register user
export const register = async (req, res, next) => {
  try {
    // register user logic

    // get data from body
    const { email, password, first_name, last_name, phone, gender } = req.body;
    const image = req.file;

    if (!email) {
      throw new CustomError("email is required", 400);
    }

    if (!password) {
      throw new CustomError("password is required", 400);
    }

    if (!first_name || !last_name) {
      throw new Error("first_name and last_name is required");
    }

    const hashed_pass = await hash_password(password);

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new CustomError("User already exists with provided email", 409);
    }

    const user = await User.create({
      email,
      password: hashed_pass,
      first_name,
      last_name,
      phone,
      gender,
    });

    if (image) {
      const { path, public_id } = await upload_file(image.path);

      user.profile_image = {
        path,
        public_id,
      };
    }

    await user.save();
    await sendAccountRegisteredEmail(user);
    // await send_email({to:user.email,html:'<h2>Account Created</h2>',subject:'Register user Success'})

    res.status(201).json({
      message: "account created successfully",
      status: "success",
      data: user,
    });
  } catch (error) {
    console.log("error", error);
    next(error);
  }
};

//* login user
export const login = async (req, res, next) => {
  try {
    // register user logic

    //*   1. get email & password from req body
    const { email, password } = req.body;

    //* 2. get user by email
    const user = await User.findOne({ email: email }).select("+password");

    //* 3. if user do not exists throw error message

    if (!user) {
      throw new Error("invalid email or password");
    }

    //* 4. compare password
    const isPassMatch = await compare_password(password, user.password);

    //* 5. password does not matched throw error
    if (!isPassMatch) {
      throw new Error("invalid email or password");
    }
    //* all ok ->

    //* generate jwt token

    const access_token = generate_jwt_token({
      _id: user._id.toString(),
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      role: user.role,
    });

    res
      .cookie("access_token", access_token, {
        secure: process.env.NODE_ENV === "development" ? false : true,
        sameSite: "none",
        httpOnly: true,
        maxAge:
          (parseInt(process.env.COOKIE_EXPIRES_IN, 10) || 7) * 24 * 60 * 60 * 1000,
      })
      .status(201)
      .json({
        message: "logged in successfully",
        status: "success",
        data: {
          user,
          access_token,
        },
      });
  } catch (error) {
    next(error);
  }
};

// change password
export const changePassword = async (req, res) => {
  try {
    const { old_password, new_password, email } = req.body;

    if (!old_password) {
      throw new Error("Old password is required");
    }

    if (!new_password) {
      throw new Error("New password is required");
    }

    // search user
    const user = User.findOne({ email }).select("+password");

    if (!user) {
      throw new Error("User not found");
    }

    const is_pass_match = await compare_password(old_password, user.password);

    if (!is_pass_match) {
      throw new Error("password does not match");
    }

    // hash new password
    const hashed_pass = await hash_password(new_password);

    user.password = hashed_pass;

    await user.save();
    await passwordChangedEmail(user);

    res.status(200).json({
      message: "password updated successfully!",
      status: "success",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "something went wrong",
      status: "error",
    });
  }
};

// * logout
export const logout = async (req, res, next) => {
  try {
    res
      .clearCookie("access_token", {
        secure: process.env.NODE_ENV === "development" ? false : true,
        sameSite: "none",
        httpOnly: true,
      })
      .status(200)
      .json({
        message: "Logged out successfully",
        data: null,
        status: "success",
      });
  } catch (error) {
    next(error);
  }
};

// get profile
export const me = async (req, res, next) => {
  const id = req.user._id;

  const user = await User.findById(id);

  if (!user) {
    throw new CustomError("User not found", 404);
  }
  res.status(200).json({
    message: "Profile fetched",
    data: user,
    status: "success",
  });
};

// forgot password