
// upload file to cloudinary
import cloudinary from '../config/cloudinary.config.js';
import CustomError from "../middleware/error-handler.middleware.js"
import path from 'path';
import fs from 'fs';

export const upload_file = async (file,folder='/')=>{
try{
//  const folder_name = path.join('team-3', folder);
const folder_name = '/team-3' + folder   //replace(/\\/g, '/'); // Ensure forward slashes for cloudinary

 const{public_id,secure_url}= await cloudinary.uploader.upload(file, {
   unique_filename: true,
   folder: folder_name
 });
 if (fs.existsSync(file)) {
    fs.unlinkSync(file);
 }
 return{
    public_id,
    path:secure_url
 }
}catch(error){
    console.log('Error uploading file to cloudinary', error);
    throw new CustomError('file upload error', 500);
}
}

export const delete_file = async (public_id) => {
   try{
      await cloudinary.uploader.destroy(public_id);
      return true;
   }catch(error){
      // console.log('Error deleting file from cloudinary', error);
      throw new CustomError('file delete error', 500);
   }
}
