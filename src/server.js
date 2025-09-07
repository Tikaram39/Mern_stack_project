import 'dotenv/config'; // Load environment variables from .env file
import express from 'express';  
import cookieParser from 'cookie-parser'; 
import { errorHandler } from "./middleware/error-handler.middleware.js";               
import {connect_db} from './config/mongodb.config.js';

// * importing routes
import auth_routes from "./routes/auth.routes.js";
import category_routes from './routes/category.routes.js'
import brand_routes from './routes/brand.routes.js'
import product_routes from './routes/product.routes.js'
import user_routes from './routes/user.routes.js'
import cart_routes from './routes/cart.routes.js'
import wishlist_routes from './routes/wishlist.routes.js'
import order_routes from './routes/order.routes.js'


 // Ensure dotenv is configured to load environment variables
const PORT = process.env.PORT || 8080;
//*  create an express app
const app = express();


// * connecting to database
connect_db();


// * middlewares
app.use(cookieParser());
app.use(express.json({ limit: '10mb' })); // for parsing application/json
app.use('/uploads', express.static('uploads/'));




//* ping routes
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'server is up & running',
    });
});

//* using routes
app.use("/api/auth", auth_routes);
app.use("/api/user", user_routes);
app.use("/api/category", category_routes);
app.use("/api/brand", brand_routes);
app.use("/api/product", product_routes);
app.use("/api/cart", cart_routes);
app.use("/api/wishlist", wishlist_routes);
app.use("/api/order", order_routes);

// * path not found
app.use((req,res,next)=>{
  next({
    message:`Can not ${req.method} on ${req.path}`,
    statusCode:501,
    success:false,
    status:'fail'
  })
})


//* Listening to the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`Press Ctrl+C to stop the server`);
});

//*error handler
app.use(errorHandler)