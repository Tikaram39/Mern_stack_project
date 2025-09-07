import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'product name is required'],
        trim:true
    },
    is_featured:{
        type:Boolean,
        default:false
    },
    is_new_arrival:{
       type:Boolean,
        default:true 
    },
    price:{
        type:Number,
        required:[true,'price is required'],
        min:1
    },
     stock:{
        type:Number,
        required:[true,'stock is required'],
        min:1,
    },
    category:{
     type:mongoose.Schema.Types.ObjectId,
     ref:'category',
     required:[true,'category is required']
    },
     brand:{
     type:mongoose.Schema.Types.ObjectId,
     ref:'brand',
     required:[true,'brand is required']
    },
    
    // cover_image -> single
    cover_image: {
     type:{
       path: {
        type: String,
        required: [true, "cover image is required"],
      },
      public_id: {
        type: String,
        required: [true, "cover image is required"],
      },
     },
        required: [true, "cover image is required"],

    },

    // images []
    images: [
      {
        type: {
          path: {
            type: String,
            required: [true, "image is required"],
          },
          public_id: {
            type: String,
            required: [true, "image is required"],
          },
        },
        required: [true, "image is required"],
        min: [3, "alteast 3 images  required"],
      },
    ],
    description:{
        type:String,
    }
},{timestamps:true})

const Product = mongoose.model("product",productSchema);
export default Product;