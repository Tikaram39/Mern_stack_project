import CustomError from "../middleware/error-handler.middleware.js"
import Category from "../models/category.models.js";
import { delete_file, upload_file } from "../utils/cloudinary.utils.js"
// get all
export const getAll = async(req,res,next)=>{
  try{
    //query all categories
    const Categories =await Category.find({})
    // send response
    res.status(200).json({
      message:'Categories fetched successfully',
      data: Categories,
      success: 'success'
    })
  }catch(error){
    next(error);
  }
}
//get by id
export const getById = async(req,res,next)=>{
  try{
    // get Category id <= client
    const { id } = req.params;
    //find category by given id
    const category = await Category.findOne({ _id: id });
    // check if Category not found
    if (!category) {
      throw new CustomError('Category not found', 404);
    }
    // send response if Category found
    res.status(200).json({
      message: 'Category fetched successfully',
      data: category,
      success: 'success'
    });
  }catch(error){
    next(error);
  }
}
// create
export const create = async(req,res,next)=>{
  try{
    // get data from request body
    const { name, description} = req.body;
    const logo = req.file
    if(!logo){
      throw new CustomError('Logo is required', 400);
    }
    // create new category
    const category = await Category.findOne({ name});
    if(!category){
      throw new CustomError(`Category with name ${category.name} already exists`, 400);
    }
    const newCategory = new Category ({name,description});
    const {path,public_id} =await upload_file(logo.path);
     newCategory.logo ={
      path,
      public_id
    }
    await newCategory.save();
    // send response
    res.status(201).json({
      message: 'Category created successfully',
      data: newCategory,
      success: 'success'
    });
  }catch(error){
    next(error);
  }
}


//update
export const update = async(req,res,next)=>{
  try{
    // get Category id <= client
    const { id } = req.params;
    // get data from request body
    const { name, description, logo } = req.body;
    const file = req.file;
    // find and update category by given id
    const Category = await Category.findByIdAndUpdate(
      id,
      { name, description, logo },
      { new: true }
    );
    // check if Category not found
    if (!Category) {
      throw new CustomError('Category not found', 404);
    }
    if (file) {
      if (Category.logo) {
        await delete_file(Category.logo.public_id);
      }
      const { path, public_id } = await upload_file(file.path);
      Category.logo = {
        path,
        public_id
      };
      await Category.save();
    }
    // send response if Category updated successfully
    res.status(200).json({
      message: 'Category updated ',
      data: Category,
      success: 'success'
    });
  }catch(error){
    next(error);
  }
}

//delete
export const remove = async(req,res,next)=>{
  try{
    // get Category id <= client
    const { id } = req.params;
    // find and delete category by given id
    const Category = await Category.findById(id);
    // check if Category not found
    if (!Category) {
      throw new CustomError('Category not found', 404);
    }
    if(Category.logo){
      await delete_file(Category.logo.public_id);
    }
    await Category.deleteOne();
    // send response if Category deleted successfully
    res.status(200).json({
      message: `Category ${Category.name} deleted successfully`,
      data: null,
      success: 'success'
    });
  }catch(error){
    next(error);
  }
}
