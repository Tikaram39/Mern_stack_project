import mongoose from 'mongoose';
import {mongodb_config} from './config.js';

export const connect_db = ()=>{
mongoose.connect(mongodb_config.url, {
    dbName: mongodb_config.db_name,
    autoCreate: true,
}).then(() => {
    console.log("Successfully connected to the database");
}).catch((error) => {
    console.error("database connection failed:");
    console.log(error)
}); 
}