import CustomError from "../middleware/error-handler.middleware.js";
import Product from "../models/product.models.js";
import Category from '../models/category.models.js';
import Brand from '../models/brand.models.js';
import { upload_file } from '../utils/cloudinary.utils.js';
import { parse } from "cookie";
import { get } from "mongoose";

// get all products
export const get_all = async (req, res, next) => {
  try {
    const {page,per_page} = req.query;
    const limit = parseInt(per_page) || 10;
    const current_page = parseInt(page) || 1;
    const skip = (current_page - 1) * limit;

    const products = await Product.find({})
    .populate('category')
    .populate('brand')
    .limit(limit)
    .skip(skip);

    const total_documents = await Product.countDocuments();
    
    const pagination = get_pagination(total_documents,current_page,limit);

    res.status(200).json({
      message: "product fetched successfully!",
      status: "success",
      data: products,
      pagination
    });
  } catch (error) {
    next(error);
  }
};

//* get by id
export const get_by_id = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      throw new CustomError("Product not found", 404);
    }

    res.status(200).json({
      message: "Product fetched",
      data: product,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//* create product
export const create = async (req,res,next) =>{
  try {

    const {name,price,stock,category,brand,description,is_featured,is_new_arrival} = req.body

    const {cover_image,images} = req.files


    if(!category || !brand){
      throw new CustomError('Category & Brand are required',400)
    }

    const product = new Product({name,price,stock,description,is_featured,is_new_arrival})

    const product_category = await Category.findById(category)
    
    if (!product_category) {
      throw new CustomError("Category not found", 404);
    }
    
    const product_brand = await Brand.findById(brand)

    if (!product_brand) {
      throw new CustomError("Brand not found", 404);
    }

    product.category = product_category._id
    product.brand = product_brand._id

    //* cover_image , 

    if(cover_image){
      const {path,public_id} = await upload_file(cover_image[0].path)

      product.cover_image = {
        path,
        public_id
      }
    }

    //* images
    if(images ){
        const promises = images.map(async(file) => await upload_file(file.path))
        const product_images = await Promise.all(promises)
        product.images = product_images

    }

    // * save product
    await product.save()

    res.status(201).json({
      message:'Product created',
      data:product,
      status:'success'
    })
    
  } catch (error) {
    next(error)
  }
}


//* update
export const update = async (req,res,next) =>{
  try {
    const { id } = req.params;
    const { name, price, stock, category, brand, description, is_featured, is_new_arrival } = req.body;

    const product = await Product.findById(id);

    if (!product) {
      throw new CustomError("Product not found", 404);
    }

    product.name = name;
    product.price = price;
    product.stock = stock;
    product.description = description;
    product.is_featured = is_featured;
    product.is_new_arrival = is_new_arrival;

    if (category) {
      const product_category = await Category.findById(category);
      if (!product_category) {
        throw new CustomError("Category not found", 404);
      }
      product.category = product_category._id;
    }

    if (brand) {
      const product_brand = await Brand.findById(brand);
      if (!product_brand) {
        throw new CustomError("Brand not found", 404);
      }
      product.brand = product_brand._id;
    }

    await product.save();

    res.status(200).json({
      message: "Product updated successfully",
      data: product,
      status: "success"
    });
  } catch (error) {
    next(error);
  }
};

//* delete
export const remove = async (req,res,next) =>{
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      throw new CustomError("Product not found", 404);
    }

    await product.remove();

    res.status(200).json({
      message: "Product deleted successfully",
      status: "success"
    });
  } catch (error) {
    next(error);
  }
};

//* get by category id
export const get_by_category = async (req, res, next) => {
  try {
    const { categoryId } = req.params;

    const products = await Product.find({ category: categoryId });

    res.status(200).json({
      message: "Products fetched successfully",
      data: products,
      status: "success"
    });
  } catch (error) {
    next(error);
  }
};

//* get featured products
export const get_featured = async (req, res, next) => {
  try {
    const products = await Product.find({ is_featured: true });

    res.status(200).json({
      message: "Featured products fetched successfully",
      data: products,
      status: "success"
    });
  } catch (error) {
    next(error);
  }
};

//* get new arrivals products
export const get_new_arrivals = async (req, res, next) => {
  try {
    const products = await Product.find({ is_new_arrival: true });

    res.status(200).json({
      message: "New arrivals fetched successfully",
      data: products,
      status: "success"
    });
  } catch (error) {
    next(error);
  }
};
