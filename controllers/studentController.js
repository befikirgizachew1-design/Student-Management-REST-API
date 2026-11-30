import students from "../data/students.js";



export const getAllStudents = (req, res) => {
  // Get search and filter values from the URL
  const { search, status, course, minGpa, maxGpa } = req.query;

  // Start with all students
  let filteredStudents = students;

  // Search by name or email
  if (search) {
    filteredStudents = filteredStudents.filter((student) => {
      return (
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase())
      );
    });
  }

  // Filter by student status
  if (status) {
    filteredStudents = filteredStudents.filter((student) => {
      return student.status.toLowerCase() === status.toLowerCase();
    });
  }

  // Filter by course
  if (course) {
    filteredStudents = filteredStudents.filter((student) => {
      return student.course.toLowerCase().includes(course.toLowerCase());
    });
  }

  // Filter by minimum GPA
  if (minGpa !== undefined) {
    filteredStudents = filteredStudents.filter((student) => {
      return student.gpa >= Number(minGpa);
    });
  }

  // Filter by maximum GPA
  if (maxGpa !== undefined) {
    filteredStudents = filteredStudents.filter((student) => {
      return student.gpa <= Number(maxGpa);
    });
  }

  // Return filtered students
  res.status(200).json(filteredStudents);
};



// Controller function to get one student by ID
export const getStudentById = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Student ID must be a positive integer",
    });
  }

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.status(200).json(student);
};

// Controller function to add a new student
export const createStudent = (req, res) => {
  const { name, email, age, course, gpa, status } = req.body;

  // Check whether the email already exists
  const emailExists = students.some((student) => {
    return student.email.toLowerCase() === email.toLowerCase();
  });

  if (emailExists) {
    return res.status(409).json({
      message: "A student with this email already exists",
    });
  }

  // Generate a new ID safely
  const newId = Math.max(...students.map((student) => student.id), 0) + 1;

  const newStudent = {
    id: newId,
    name,
    email,
    age,
    course,
    gpa,
    status,
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student created successfully",
    student: newStudent,
  });
};

// Controller function to update a student
export const updateStudent = (req, res) => {
  const id = Number(req.params.id);

  // Check whether the ID is valid
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Student ID must be a positive integer",
    });
  }

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  const { name, email, age, course, gpa, status } = req.body;

  // Check whether another student already uses this email
  const emailExists = students.some((existingStudent) => {
    return (
      existingStudent.id !== id &&
      existingStudent.email.toLowerCase() === email.toLowerCase()
    );
  });

  if (emailExists) {
    return res.status(409).json({
      message: "Another student already uses this email",
    });
  }

  // Replace the student's information
  Object.assign(student, {
    name,
    email,
    age,
    course,
    gpa,
    status,
  });

  res.status(200).json({
    message: "Student updated successfully",
    student,
  });
};
// Controller function to partially update a student
export const partialUpdateStudent = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Student ID must be a positive integer",
    });
  }

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  const updates = req.body;

  // Check for duplicate email only if email is being updated
  if (updates.email) {
    const emailExists = students.some((existingStudent) => {
      return (
        existingStudent.id !== id &&
        existingStudent.email.toLowerCase() === updates.email.toLowerCase()
      );
    });

    if (emailExists) {
      return res.status(409).json({
        message: "Another student already uses this email",
      });
    }
  }

  Object.assign(student, updates);

  res.status(200).json({
    message: "Student updated successfully",
    student,
  });
};


 // Controller function to delete a student
export const deleteStudent = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Student ID must be a positive integer",
    });
  }

  const studentIndex = students.findIndex((student) => student.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  const deletedStudent = students.splice(studentIndex, 1);

  res.status(200).json({
    message: "Student deleted successfully",
    student: deletedStudent[0],
  });
};


export const getStudentStats = (req, res) => {
  // Calculate total number of students
  const totalStudents = students.length;

  // Calculate the sum of all GPAs
  const totalGpa = students.reduce((total, student) => {
    return total + student.gpa;
  }, 0);

  // Calculate average GPA
  const averageGpa =
    totalStudents === 0 ? 0 : Number((totalGpa / totalStudents).toFixed(2));

  // Count students in each course
  const studentsByCourse = students.reduce((counts, student) => {
    counts[student.course] = (counts[student.course] || 0) + 1;

    return counts;
  }, {});

  // Count active and inactive students
  const activeStudents = students.filter(
    (student) => student.status === "Active",
  ).length;

  const inactiveStudents = students.filter(
    (student) => student.status === "Inactive",
  ).length;

  // Return statistics
  res.status(200).json({
    totalStudents,
    averageGpa,
    studentsByCourse,
    studentsByStatus: {
      active: activeStudents,
      inactive: inactiveStudents,
    },
  });
};

