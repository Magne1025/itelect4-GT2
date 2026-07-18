// ===== INTERFACES =====
// An interface defines the SHAPE of an object -- what fields it must have.
export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  score: number;
}

export interface Course {
  code: string;
  title: string;
  units: number;
  semester: string;
}

export interface Submission {
  id: number;
  studentId: number;
  courseCode: string;
  repoUrl: string;
  submittedAt: Date;
  score?: number; // ? means this field is optional
}

export type Role = "student" | "admin" | "instructor";
export type Grade = "A" | "B" | "C" | "F";

// ===== TYPE ALIASES =====
export type ID = number | string;

export type Coordinate = {
  x: number;
  y: number;
};

export type Formatter = (value: number) => string;

export type StringOrNumber = string | number;
export type Status = "pending" | "active" | "inactive";

// ===== INTERSECTION TYPES -- combines ALL properties =====
export type StudentWithCourse = User & {
  enrolledCourse: Course;
  gpa: number;
};
