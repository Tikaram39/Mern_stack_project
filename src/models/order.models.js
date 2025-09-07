import mongoose from 'mongoose';
import { order_status, payment_methods } from '../config/constants.js';
const order_Schema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, "User is required"]
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: [true, "Product is required"]
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity must be at least 1"]
    },
    total_price: {
      type: Number,
      required: [true, "Total price is required"]
    }
  }],
  total_amount: {
    type: Number,
    required: [true, "Total amount is required"],
    min: [0, "Total amount must be at least 0"]
  },
  shipping_address: {
    type: {
      state: {
        type: String,
        required: [true, "State is required"]
      },
      district: {
        type: String,
        required: [true, "District is required"]
      },
      city: {
        type: String,
        required: [true, "City is required"]
      },
      street: {
        type: String,
        required: [true, "Street is required"]
      },
     phone_number: {
    type: String,
    required: [true, "Phone number is required"],
    match: [/^\d{10}$/, "Please enter a valid 10-digit phone number"]
  },
   
    },
    required: [true, "Shipping address is required"]
  },
  payment_methods: {
    type: String,
    enum: Object.values(payment_methods),
    default: payment_methods.COD
  },
  status: {
    type: String,
    enum: Object.values(order_status),
    default: order_status.PENDING,
  },

}, { timestamps: true });

const Order = mongoose.model('Order', order_Schema);
export default Order;