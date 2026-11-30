// Allowed student properties
const allowedFields = ["name", "email", "age", "course", "gpa", "status"];

// Fields required for POST and PUT
const requiredFields = ["name", "email", "age", "course", "gpa", "status"];

const validateField = (field, value) => {
  if (field === "name") {
    return typeof value === "string" && value.trim() !== "";
  }

  if (field === "email") {
    return (
      typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    );
  }

  if (field === "age") {
    return Number.isInteger(value) && value >= 1;
  }

  if (field === "course") {
    return typeof value === "string" && value.trim() !== "";
  }

  if (field === "gpa") {
    return typeof value === "number" && value >= 0 && value <= 4;
  }

  if (field === "status") {
    return value === "Active" || value === "Inactive";
  }

  return false;
};

// Reusable validation middleware
const validateStudent = (mode) => {
  return (req, res, next) => {
    const studentData = req.body;

    // Check that the request body is an object
    if (
      studentData === null ||
      typeof studentData !== "object" ||
      Array.isArray(studentData)
    ) {
      return res.status(400).json({
        message: "Request body must be a valid JSON object",
      });
    }

    const submittedFields = Object.keys(studentData);

    // Check for empty request body
    if (submittedFields.length === 0) {
      return res.status(400).json({
        message: "Please provide student information",
      });
    }

    // Reject properties that are not allowed
    const invalidField = submittedFields.find(
      (field) => !allowedFields.includes(field),
    );

    if (invalidField) {
      return res.status(400).json({
        message: `${invalidField} is not an allowed field`,
      });
    }

    // POST and PUT must include every required field
    if (mode === "create" || mode === "replace") {
      const missingFields = requiredFields.filter(
        (field) => !submittedFields.includes(field),
      );

      if (missingFields.length > 0) {
        return res.status(400).json({
          message: "Missing required fields",
          missingFields: missingFields,
        });
      }
    }

    // Validate every field that the client submitted
    for (const field of submittedFields) {
      if (!validateField(field, studentData[field])) {
        return res.status(400).json({
          message: `Invalid value for ${field}`,
        });
      }
    }

    // If all information is valid, continue to the controller
    next();
  };
};

export default validateStudent;

