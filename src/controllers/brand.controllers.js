
import CustomError from "../middleware/error-handler.middleware.js"
import brand from "../models/brand.models.js"
import { delete_file, upload_file } from "../utils/cloudinary.utils.js"




// get all
export const getAll = async(req,res,next)=>{
    try {
        // query all categories
        const brands = await Brand.find({})


        // send response 
        res.status(200).json({
            message:'brands fetched',
            data:brands,
            status:'success'
        })
        
    } catch (error) {
        next(error)     
    }
}

// get by id

export const getById = async(req,res,next)=>{
try{
    // 1
    // get category id <- client
    const {id} = req.params

    // cat with id 1
    // find category by given id

    const brand = await Brand.findOne({_id:id})

    // check if category not found
    if(!brand){
        throw new CustomError('Brand not found',404)
    }

    // send response
    res.status(200).json({
        message:'Brand fetched',
        data:brand,
        status:'success'
    })

}catch(error){
    next(error)
}
}


// create 

export const create = async(req,res,next) =>{
    try {
        const {name,description} = req.body
        const logo = req.file;

        if(!logo){
            throw new CustomError('logo is required',400)
        }

        const brand = await Brand.findOne({name})

        if(brand){
            throw new CustomError(`brand with name ${brand.name} already exists`,400)
        }

        const new_brand = new Brand({name,description})

        const {path,public_id} = await upload_file(logo.path)

        new_brand.logo = {
            path,
            public_id
        }

        // save category
        await new_brand.save()


        res.status(201).json({
            message:'brand created',
            data:new_brand,
            status:'success'

        })
    
        
    } catch (error) {
        next(error)
    }
}

// update
export const update  = async(req,res,next) =>{

    try {
        const {id} = req.params
        const {name,description} = req.body
        const file = req.file

        // find & update category by id
        const brand = await Brand.findByIdAndUpdate(id,{name,description},{new:true})

        if(!brand){
             throw new CustomError('brand not found',404)
        }

        if(file){
        //     // delete old image
            if(brand.logo){
                 delete_file(brand.logo.public_id)
            }

            // upload new image
            const {path,public_id} = await upload_file(file.path)
            brand.logo = {
                    path,
                    public_id
            }

            await brand.save()
        }


        res.status(201).json({
            message:'brand updated',
            data:brand,
            status:'success'
        })
        

        
    } catch (error) {
        next(error)
    }

}

// delete
 export const  remove = async (req,res,next) =>{

    try{
        // get id of category to be deleted
        const {id} = req.params

        const brand = await Brand.findById(id)

        if(!brand){
            throw new CustomError('brand not found',404)
        }

        if(brand.logo){ 
            delete_file = (brand.logo.public_id);   
        }

        await brand.deleteOne()

        res.status(200).json({
            message:`brand ${brand.name} deleted`,
            status:'success',
            data:null
        })

    }catch(error){
        next(error)
    }

}





