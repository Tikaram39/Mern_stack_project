import multer from "multer";
import fs from 'fs';
import path from 'path';
import CustomError from "./error-handler.middleware.js";


export const uploader = (folder='/') => {
    const upload_path = 'uploads' + folder
    const size_limit = 5*1024 * 1024
    const allowed_extensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.mp4', '.mkv', '.avi', '.mov', '.wmv', '.flv'];

    const myStorage = multer.diskStorage({
        destination: (req, file, cb) => {
            if(!fs.existsSync(upload_path)){
                fs.mkdirSync(upload_path, {recursive: true});
            }
            cb(null, upload_path)
        },
        filename: (req, file, cb) => {
            const file_name = Date.now() + '-' + file.originalname; 
            cb(null, file_name)
        }
    })
   const fileFilter = (req, file, cb) => {
    const file_ext_name = path.extname(file.originalname);
    const is_allowed_ext = allowed_extensions.includes(file_ext_name);
    if(is_allowed_ext){
        cb(null, true);
    } else {
        const error = new CustomError(`File format ${file_ext_name} is not allowed. Only ${allowed_extensions.join(', ')} are allowed formats.`, 400);
        cb(error, false);
    }
   }
   const upload = multer({storage:myStorage,limits:{fileSize:size_limit},fileFilter})
    return upload
}