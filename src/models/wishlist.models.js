// create a wishlist models.js
import mongoose from 'mongoose';

const wishlist_Schema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
      required: [true, 'User is required'],
  },
  products: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'product',
    required: [true, 'Product is required']
  }]
}, { timestamps: true });

export default mongoose.model('wishlist', wishlist_Schema);