import { v4 as uuidv4 } from "uuid";

export default function EnrollmentsDao(db) {
  function findAllEnrollments() {
    return db.enrollments;
  }

  function findEnrollmentsByUser(userId) {
    return db.enrollments.filter(enrollment => enrollment.user === userId);
  }

  function findEnrollmentsByCourse(courseId) {
    return db.enrollments.filter(enrollment => enrollment.course === courseId);
  }

  function findEnrollment(userId, courseId) {
    return db.enrollments.find(enrollment => 
      enrollment.user === userId && enrollment.course === courseId
    );
  }

  function enrollUserInCourse(userId, courseId) {
    // Check if already enrolled
    const existingEnrollment = findEnrollment(userId, courseId);
    if (existingEnrollment) {
      return { success: false, message: "User already enrolled in this course" };
    }

    const newEnrollment = { _id: uuidv4(), user: userId, course: courseId };
    db.enrollments = [...db.enrollments, newEnrollment];
    return { success: true, enrollment: newEnrollment };
  }

  function unenrollUserFromCourse(userId, courseId) {
    const initialLength = db.enrollments.length;
    db.enrollments = db.enrollments.filter(enrollment => 
      !(enrollment.user === userId && enrollment.course === courseId)
    );
    
    if (db.enrollments.length < initialLength) {
      return { success: true, message: "User unenrolled successfully" };
    } else {
      return { success: false, message: "Enrollment not found" };
    }
  }

  return { 
    findAllEnrollments,
    findEnrollmentsByUser,
    findEnrollmentsByCourse,
    findEnrollment,
    enrollUserInCourse,
    unenrollUserFromCourse
  };
}