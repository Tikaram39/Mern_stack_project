import User from "../models/user.models.js";
import { upload_file } from "../utils/cloudinary.utils.js";
import CustomError from "../middleware/error-handler.middleware.js";


// get all users
export const getAllUsers = (req, res) => {
    // Logic for getting all users
        res.status(200).json({
            message: 'Users retrieved successfully',
            status: 'success',
            data: {}
        });
    };



// get user by id
export const getUserById = (req, res) => {
    const userId = req.params.id;
    // Logic for getting a user by ID
    res.status(200).json({
        message: `User with ID ${userId} retrieved successfully`,
        status: 'success',
        data: {}
    });
};


// delete user
export const deleteUser = (req, res) => {
    const userId = req.params.id;
    // Logic for deleting a user
    res.status(200).json({
        message: `User with ID ${userId} deleted successfully`,
        status: 'success',
        data: {}
    });
}; 

// update profile image
export const update_profile = async(req,res,next) => {
    try{
        const{id} = req.params;
        const{first_name,last_name,phone,gender} = req.body;
        const image = req.file;
        const user = await User.findById(id);
        if(!user){
            throw new Error("User not found,404");
        }
        if(first_name) user.first_name = first_name;
        if(last_name) user.last_name = last_name;
        if(phone) user.phone = phone;
        if(gender) user.gender = gender;
        if (image) {
            const { path, public_id } = await upload_File(image.path);
            // add delete old profile image
            if(user.profile_image){
                await delete_file(user.profile_image.public_id);
            }
            
            // add new profile image
            user.profile_image = {
                path,
                public_id
            };
        }
        await user.save();
        res.status(200).json({
            message: 'User profile updated successfully',
            status: 'success',
            data: user
        });
    }catch(error){
        next(error)
    }
}
    