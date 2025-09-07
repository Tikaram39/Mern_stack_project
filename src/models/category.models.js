import  mongoose  from 'mongoose';

// name description , logo


const categorySchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'name is required'],
        unique:[true,'category with provided name already exists'],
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
        type:String
    },

},{timestamps:true,});

const Category = mongoose.model('category',categorySchema)

export default Category