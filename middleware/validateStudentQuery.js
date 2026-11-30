const validateStudentQuery = (req, res, next) => {
  const { search, status, course, minGpa, maxGpa } = req.query;

  // Check whether unsupported query parameters were sent
  const allowedQueries = ["search", "status", "course", "minGpa", "maxGpa"];

  const receivedQueries = Object.keys(req.query);

  const invalidQuery = receivedQueries.find((query) => {
    return !allowedQueries.includes(query);
  });

  if (invalidQuery) {
    return res.status(400).json({
      message: `Invalid query parameter: ${invalidQuery}`,
    });
  }

  // Validate status
  if (status && !["active", "inactive"].includes(status.toLowerCase())) {
    return res.status(400).json({
      message: "Status must be Active or Inactive",
    });
  }

  // Validate minimum GPA
  if (minGpa !== undefined) {
    if (
      minGpa.trim() === "" ||
      !Number.isFinite(Number(minGpa)) ||
      Number(minGpa) < 0 ||
      Number(minGpa) > 4
    ) {
      return res.status(400).json({
        message: "minGpa must be a number between 0 and 4",
      });
    }
  }

  // Validate maximum GPA
  if (maxGpa !== undefined) {
    if (
      maxGpa.trim() === "" ||
      !Number.isFinite(Number(maxGpa)) ||
      Number(maxGpa) < 0 ||
      Number(maxGpa) > 4
    ) {
      return res.status(400).json({
        message: "maxGpa must be a number between 0 and 4",
      });
    }
  }

  // Minimum GPA cannot be greater than maximum GPA
  if (
    minGpa !== undefined &&
    maxGpa !== undefined &&
    Number(minGpa) > Number(maxGpa)
  ) {
    return res.status(400).json({
      message: "minGpa cannot be greater than maxGpa",
    });
  }

  next();
};

export default validateStudentQuery;
