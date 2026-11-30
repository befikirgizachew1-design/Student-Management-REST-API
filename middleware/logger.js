const logger = (req, res, next) => {
  // Get the current date and time
  const currentTime = new Date().toISOString();

  // Display request information in the terminal
  console.log(`[${currentTime}] ${req.method} ${req.originalUrl}`);

  // Continue to the next middleware or route
  next();
};

export default logger;
