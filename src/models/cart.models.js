import mongoose, { mongo } from "mongoose";

const cart_schema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: [true, "User is required"],
    },
    items: [
      {
        type: {
          product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "product",
            required: [true, "Product is required"],
          },
          quantity: {
            type: Number,
            reuired: [true, "Quantity is required"],
            min: [1, "Quantity must be a positive number"],
          },
          total_price: {
            type: Number,
            reuired: [true, "Total price is required"],
          },
        },
      },
    ],
    total_amount: {
      type: Number,
      reuired: [true, "Total amount is required"],
      min: [0, "Quantity must be a positive number"],
    },
  },
  { timestamps: true }
);


const Cart = mongoose.model('cart',cart_schema)
export default Cart