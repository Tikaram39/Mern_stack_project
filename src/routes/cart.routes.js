//create cart routes

import express from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { 
  clear_cart,
  create_Cart, 
  get_cart,
  remove_product, 
} from '../controllers/cart.controller.js';
import { only_user } from '../config/constants.js';

const router = express.Router();

// add item to cart
router.post('/', authenticate(only_user), create_Cart);

// get user's cart
router.get('/', authenticate(only_user), get_cart);
router.post('/', authenticate(only_user), clear_cart);
router.put('/:product', authenticate(only_user), remove_product);


// // update cart item quantity
// router.put('/:itemId', authenticate(), updateCartItem);

// // remove item from cart
// router.delete('/:itemId', authenticate(), removeFromCart);

// // clear entire cart
// router.delete('/', authenticate(), clearCart);

export default router;