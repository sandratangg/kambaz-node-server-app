import EnrollmentsDao from "./dao.js";

export default function EnrollmentRoutes(app, db) {
  const dao = EnrollmentsDao(db);

  // Get all enrollments
  app.get("/api/enrollments", (req, res) => {
    const enrollments = dao.findAllEnrollments();
    res.json(enrollments);
  });

  // Get enrollments for a specific user
  app.get("/api/users/:userId/enrollments", (req, res) => {
    const { userId } = req.params;
    const enrollments = dao.findEnrollmentsByUser(userId);
    res.json(enrollments);
  });

  // Get enrollments for a specific course
  app.get("/api/courses/:courseId/enrollments", (req, res) => {
    const { courseId } = req.params;
    const enrollments = dao.findEnrollmentsByCourse(courseId);
    res.json(enrollments);
  });

  // Check if user is enrolled in course
  app.get("/api/users/:userId/courses/:courseId/enrollment", (req, res) => {
    const { userId, courseId } = req.params;
    const enrollment = dao.findEnrollment(userId, courseId);
    if (enrollment) {
      res.json({ enrolled: true, enrollment });
    } else {
      res.json({ enrolled: false });
    }
  });

  // Enroll user in course
  app.post("/api/users/:userId/courses/:courseId/enroll", (req, res) => {
    const { userId, courseId } = req.params;
    const result = dao.enrollUserInCourse(userId, courseId);
    
    if (result.success) {
      res.status(201).json(result);
    } else {
      res.status(400).json(result);
    }
  });

  // Unenroll user from course
  app.delete("/api/users/:userId/courses/:courseId/enroll", (req, res) => {
    const { userId, courseId } = req.params;
    const result = dao.unenrollUserFromCourse(userId, courseId);
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(404).json(result);
    }
  });

  // Alternative route for enrolling (using POST to /enrollments)
  app.post("/api/enrollments", (req, res) => {
    const { userId, courseId } = req.body;
    const result = dao.enrollUserInCourse(userId, courseId);
    
    if (result.success) {
      res.status(201).json(result);
    } else {
      res.status(400).json(result);
    }
  });

  // Alternative route for unenrolling (using DELETE to /enrollments)
  app.delete("/api/enrollments", (req, res) => {
    const { userId, courseId } = req.body;
    const result = dao.unenrollUserFromCourse(userId, courseId);
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(404).json(result);
    }
  });
}
