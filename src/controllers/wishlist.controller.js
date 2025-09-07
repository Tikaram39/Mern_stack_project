import wishlistModel from "../models/wishlist.models.js";
import Wishlist from "../models/wishlist.models.js";

// add to wishlist
export const add = async (req, res, next) => {
  try {
    const { product_id } = req.body;
    const user_id = req.user.user_id;
    let wish_list = null;
    if (!product_id) {
      throw new CustomError("Product id is required", 400);
    }

    wish_list = await Wishlist.findOne({ product: product_id, user: user_id });

    if (!wish_list) {
      //* if product not exists on wishlits -> create new
      const wish_list = await Wishlist.create({
        product: product_id,
        user: user_id,
      });

      res.status(201).json({
        message: "Product added to wishlist",
        data: wish_list,
        status: "success",
      });
    } else {
      //* if product already exists on wishlits -> delete

      await wish_list.deleteOne();

      res.status(200).json({
        message: "Product removed from wishlist",
        data: wish_list,
        status: "success",
      });
    }
  } catch (error) {
    next(error);
  }
};

//? get wishlist
export const get_all = async (req, res, next) => {
  try {
    const user_id = req.user._id;

    const wishlist = await Wishlist.find({ user: user_id })
      .populate("user")
      .populate("product");

    res.status(200).json({
      message: "wishlist fetched",
      data: wishlist,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//* clear all
export const clear_all = async (req, res, next) => {
  try {
    const user = req.user._id;

    await Wishlist.deleteMany({ user });

    res.status(200).json({
      message: "wishlist cleared",
      ststus: "success",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};
