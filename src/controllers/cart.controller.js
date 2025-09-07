// create cart

import CustomError from "../middleware/error-handler.middleware.js";
import Cart from "../models/cart.models.js";
import Product from "../models/product.models.js";

export const create_Cart = async (req, res, next) => {
  try {
    let cart = null;
    const user_id = req.user._id;
    const { product_id, quantity } = req.body;
    if (!product_id || !quantity) {
      throw new CustomError("Product id and quantity are required", 400);
    }

    if (parseInt(quantity) < 1) {
      throw new CustomError("Quantity can not be less than 1", 400);
    }

    const product = await Product.findById(product_id);

    if (!product) {
      throw new CustomError("Product not found", 404);
    }

    cart = await Cart.findOne({ user: user_id });

    const total_price = (product.price * parseInt(quantity)).toFixed(2);

    if (!cart) {
      cart = new Cart({ user: user_id });
      cart.items.push({
        product: product._id,
        quantity: parseInt(quantity),
        total_price: parseFloat(total_price),
      });

      cart.total_amount = total_price;

      await cart.save();

      res.status(201).json({
        message: "Product added to cart.",
        staus: "success",
        data: cart,
      });
    } else {
      const product_exists = cart.items.filter(
        (item) => item.product.toString() === product_id.toString()
      )[0];

      if (!product_exists) {
        cart.items.push({
          product: product._id,
          quantity: parseInt(quantity),
          total_price: parseFloat(total_price),
        });

        cart.total_amount += total_price;
      } else {
        const total_amount =
          cart.total_amount - product_exists.total_price + total_price;
        product_exists.total_price = total_price;
        product_exists.quantity = parseInt(quantity);

        cart.total_amount = total_amount;
      }

      await cart.save();

      res.status(200).json({
        message: "Product added to cart",
        status: "success",
        data: cart,
      });
    }
  } catch (error) {
    next(error);
  }
};

// get cart

export const get_cart = async (req, res, next) => {
  try {
    const user_id = req.usr._id;

    const cart = await Cart.findOne({ user: user_id })
      .populate("user")
      .populate("items.product");

    res.status(200).json({
      message: "cart fetched",
      data: cart,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

// remove product from cart
export const remove_product = async (req, res, next) => {
  try {
    const user_id = req.user._id;
    const { product_id } = req.params;

    const cart = await Cart.findOne({ user: user_id });

    if (!cart) {
      throw new CustomError("Cart  is not created", 400);
    }

    const product = cart.items.filter(
      (item) => item.product.toString() === product_id.toString()
    )[0];

    if (!product) {
      throw new CustomError("Product does not exist in cart", 404);
    }

    cart.total_amount -= product.total_price;

    await cart.save();

    res.status(200).json({
      message: "Product removed from cart",
      status: "success",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

// delete / clear cart
export const clear_cart = async (req, res, next) => {
  try {
    const user = req.user._id;

    const cart = await Cart.findOne({ user });

    if (!cart) {
      throw new CustomError("Cart is not created yet", 400);
    }

    cart.items = [];

    await cart.save();

    res.status(200).json({
      message: "Cart cleared Successfully",
      status: "success",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};
