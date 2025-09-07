// name, description, logo
import mongoose from "mongoose";

const brandSchema = new mongoose.Schema({
  name: {
    type: String,
    required:[true,'name is required'],
    unique:[true,'brand with provided name already exists'],
    trim:true
  },
    logo:{
        path:{
            type:String,
            required:[true,"logo path is required"]
        },
         public_id:{
            type:String,
            required:[true,"logo public id is required"]
        }
},
description:{
  type:String,
},
},{timestamps:true,});

const Brand = mongoose.model("brand", brandSchema);

export default Brand;
