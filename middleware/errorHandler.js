const errorHandler = (err, req, res, next) => {
  // Display the error in the terminal
  console.error(err);

  // Get the appropriate HTTP status code
  const statusCode = err.status || err.statusCode || 500;

  // Handle invalid JSON request bodies
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON format",
    });
  }

  // Send an error response
  res.status(statusCode).json({
    message:
      statusCode === 500
        ? "Internal server error"
        : err.message || "Request failed",
  });
};

export default errorHandler;
