import express from "express";
import studentsRouter from "./routes/students.js";

import logger from "./middleware/logger.js";

import errorHandler from "./middleware/errorHandler.js";

// Create an Express application
const app = express();

app.use(logger);

// Middleware to read incoming JSON data
app.use(express.json());

// Connect student routes
app.use("/api/students", studentsRouter);

// Root route
app.get("/", (req, res) => {
  res.send("Student Management API is running!");
});

// Handle unknown routes
app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);

    error.status = 404;

    next(error);
});

// Centralized error handling middleware
app.use(errorHandler);

// Define the port number
const PORT = 7000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
