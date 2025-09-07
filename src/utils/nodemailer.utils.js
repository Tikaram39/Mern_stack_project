import nodemailer from 'nodemailer';
import CustomError from '../middleware/error-handler.middleware.js';
import { smtp_config } from '../config/config.js';
// transporter
const transporter = nodemailer.createTransport({
    host:smtp_config.host,
    port:smtp_config.port,
    secure:Number(smtp_config.port) === 465 ? true:false,
    service:smtp_config.service,
    auth:{
        user:smtp_config.user,
        pass:smtp_config.pass,
    }
})

// email sending function
export const send_email = async({to, subject, html, cc=null , bcc=null , attachments=null})=>{
try{
   const message_body = {
    from:`"e-commerce" <${smtp_config.from}>`,
    to,
    subject,
    html
   };
     //
    if(cc){
        message_body['cc'] = cc
    }

    if(bcc){
        message_body['bcc'] = bcc
    }

    if(attachments){
        message_body['attachments'] = attachments
    }
    
   return await transporter.sendMail(message_body);
} catch (error){
    console.log(error)
    
 throw new CustomError('Email sending error',500)
}
};