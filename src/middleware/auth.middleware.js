import User from "../models/user.models.js";
import { decode_token } from "../utils/jwt.utils.js";
import CustomError from "./error-handler.middleware.js";

export const authenticate = () => {
  return async (req, res, next) => {
    try {
      const token = req.cookies.access_token;

      if (!token) {
        throw new CustomError("access token required", 401);
      }

      //*   verify token
      const decoded_data = decode_token(token);

      if (!decoded_data) {
        throw new CustomError("Unauthorized. Access denied", 401);
      }

      if (Date.now() > decoded_data.exp * 1000) {
        res
          .clearCookie("access_token", {
            secure: process.env.NODE_ENV === "development" ? false : true,
            sameSite: "none",
            httpOnly: true,
          })
          .status(401)
          .json({
            message: "Unauthorized. Access denied",
            success: false,
          });
      }

      const user = await User.findById(decoded_data._id);

      if (!user) {
        throw new CustomError("Unauthorized. Access denied", 401);
      }

      // role based authorization = [admin,user]
      // if(roles && Array.isArray(roles) && !roles.includes(decoded_data.role)){
      //   throw new CustomError('Forbidden. You can not access this resource',403)
      // }
      const roles = ['admin', 'user'];

if (roles && Array.isArray(roles) && !roles.includes(user.role)) {
  throw new CustomError('Forbidden. You can not access this resource', 403);
}

      req.user = user;

      next();
    } catch (error) {
      console.log(error);
      next(error);
    }
  };
};
