export const mongodb_config = {
    url:process.env.DB_URI,
    db_Name: process.env.DB_NAME,
}

export const cloudinary_config = {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
}
export const smtp_config = {
    host:process.env.SMTP_HOST,
    port:process.env.SMTP_PORT,
    user:process.env.SMTP_USER,
    pass:process.env.SMTP_PASS,
    from:process.env.SMTP_USER
}