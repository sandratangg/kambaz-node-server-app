import { v4 as uuidv4 } from "uuid";

export default function AssignmentsDao(db) {
  function findAllAssignments() {
    return db.assignments;
  }

  function findAssignmentsByCourse(courseId) {
    return db.assignments.filter(assignment => assignment.course === courseId);
  }

  function findAssignmentById(assignmentId) {
    return db.assignments.find(assignment => assignment._id === assignmentId);
  }

  function createAssignment(assignment) {
    const newAssignment = { ...assignment, _id: uuidv4() };
    db.assignments = [...db.assignments, newAssignment];
    return newAssignment;
  }

  function updateAssignment(assignmentId, assignmentUpdates) {
    const assignment = db.assignments.find(assignment => assignment._id === assignmentId);
    if (assignment) {
      Object.assign(assignment, assignmentUpdates);
      return assignment;
    }
    return null;
  }

  function deleteAssignment(assignmentId) {
    const { assignments, grades } = db;
    db.assignments = assignments.filter(assignment => assignment._id !== assignmentId);
    // Also remove any grades associated with this assignment
    db.grades = grades.filter(grade => grade.assignment !== assignmentId);
    return { success: true };
  }

  return {
    findAllAssignments,
    findAssignmentsByCourse,
    findAssignmentById,
    createAssignment,
    updateAssignment,
    deleteAssignment
  };
}
