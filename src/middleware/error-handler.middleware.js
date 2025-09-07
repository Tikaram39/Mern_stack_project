class CustomError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = Number(statusCode) >= 400 && Number(statusCode) <500 ? 'fail' : "error";
    Error.captureStackTrace(this, CustomError);
  }
}
export const errorHandler = (error, req, res, next) => {
  console.log(error);
 
  const message = error?.message || "internal server error";
  const statusCode = error?.statusCode || 500;
  const status = error?.status || "server_error";
  const success = error?.success || false
  res.status(statusCode).json({
    message,
    status,
    success,
    error,
    originalError: process.env.NODE_ENV === 'development' ? error.stack : message
  });
};

export default CustomError;