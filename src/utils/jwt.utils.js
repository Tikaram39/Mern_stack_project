import jwt from "jsonwebtoken";
import CustomError from "../middleware/error-handler.middleware.js";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN;

export const generate_jwt_token = (payload) => {
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN || "7d" });
  return token;
};

export const decode_token = (token) => {
  try {
   return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw new CustomError("Invalid token", 400);
  }
};
