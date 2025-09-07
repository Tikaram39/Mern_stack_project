import CustomError from "../middleware/error-handler.middleware.js";
import Order from "../models/order.models.js";
import Product from "../models/product.models.js";
import Cart from "../models/cart.models.js";
import { order_status } from "../config/constants.js";

//* create order
export const create = async (req, res, next) => {
  try {
    const user = req.user._id;
    const { items, phone_number, shipping_address, payment_method } = req.body;

    if (!items) {
      throw new CustomError("Items is required", 400);
    }

    if (!shipping_address) {
      throw new CustomError("Shipping address is required", 400);
    }

    const parserd_address = JSON.parse(shipping_address);
    const parsed_items = JSON.parse(items); //[{product:'<product id>' , quantity:6},]

    const order = new Order({
      user,
      phone_number,
      payment_method,
      shipping_address: parserd_address,
    });

    const order_items = parsed_items.map(async (item) => {
      const is_product_exists = await Product.findById(item.product);
      if (!is_product_exists) {
        return null;
      }

      return {
        product: is_product_exists._id,
        quantity: parseInt(item.quantity),
        total_price: (
          parseInt(item.quantity) * is_product_exists.price
        ).toFixed(2),
      };
    });

    const filtered_items = order_items.filter((item) => item !== null);

    const total_amount = filtered_items.reduce((acc, item) => {
      return (acc += parseFloat(item.total_price));
    }, 0);

    order.items = filtered_items;
    order.total_amount = total_amount;

    // delete cart
    await Cart.deleteOne({ user });

    await order.save();

    res.status(201).json({
      message: "Order placed successfully",
      status: "success",
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

//* get all order (admin)
export const get_all = async (req, res, next) => {
  try {
    const orders = await Order.find({})
      .populate("user")
      .populate("items.product");
    res.status(200).json({
      message: "All orders fetched",
      data: orders,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};
//* get by id
export const get_by_id = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id)
      .populate("user")
      .populate("items.product");

    if (!order) {
      throw new CustomError("Order not found", 404);
    }

    res.status(200).json({
      message: "Order fetched",
      data: order,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//* change status

export const update_status = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
    if (!order) {
      throw new CustomError("Order not found", 404);
    }
    res.status(200).json({
      message: "Order status updated",
      data: order,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//* cancel order (user)
export const cancel_order = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = req.user._id;

    const order = await Order.findOneAndUpdate(
      { _id: id, user },
      { status: order_status.CANCELED },
      { new: true }
    );
    if (!order) {
      throw new CustomError("Order not found", 404);
    }
    res.status(200).json({
      message: "Order status updated",
      data: order,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//* get all users order (user)
export const get_all_user_orders = async (req, res, next) => {
  try {
    const user = req.user._id;
    const orders = await Order.find({ user })
      .populate("user")
      .populate("items.product");
    res.status(200).json({
      message: "All orders fetched",
      data: orders,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//* delete order (admin)
export const remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await Order.findByIdAndDelete(id);
    if (!order) {
      throw new CustomError("Order not found", 404);
    }
    res.status(200).json({
      message: "Order deleted",
      data: null,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};
