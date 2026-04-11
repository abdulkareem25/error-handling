export async function errorHandler(err, req, res, next) {

  const statusCode = err.statusCode || 500;

  if (process.env.NODE_ENV === "development") {
    return res.status(statusCode).json({
      message: err.message,
      stack: err.stack
    });
  }

  return res.status(statusCode).json({
    message: err.message || "Something went wrong."
  });
};