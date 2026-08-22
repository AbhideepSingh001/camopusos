/**
 * CampusOS API — Upcoming Modules (PLACEHOLDER)
 * -----------------------------------------------
 * Nothing below this line is implemented yet. These are reserved shapes so
 * teams building other modules know what base paths and rough data shapes
 * to target, and so shared-types has stable names to import from once real
 * work starts. DO NOT treat anything here as a working endpoint — check
 * openapi.yaml's "implemented: false" flag / this file's TODOs before
 * building against it.
 *
 * When you start building one of these modules:
 *   1. Replace the placeholder interface with the real shape.
 *   2. Add real request/response types following the auth.types.ts pattern.
 *   3. Update openapi.yaml with real paths, mark implemented: true.
 *   4. Remove the corresponding TODO comment here.
 */

// TODO(admissions-team): flesh out — base path /api/admissions
export interface AdmissionsLeadPlaceholder {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  status: "NEW" | "CONTACTED" | "APPLIED" | "ADMITTED" | "REJECTED" | "ENROLLED";
  source: string; // e.g. "website_form", "referral", "walk_in"
  assignedRecruiterId: string | null;
  createdAt: string; // ISO date
}

// TODO(academics-team): flesh out — base path /api/academics
export interface CoursePlaceholder {
  id: string;
  code: string; // e.g. "CS301"
  title: string;
  credits: number;
  facultyId: string;
}

export interface GradePlaceholder {
  id: string;
  studentId: string;
  courseId: string;
  term: string; // e.g. "2026-FALL"
  grade: string | null; // null until graded
}

// TODO(faculty-alumni-team): flesh out — base path /api/faculty, /api/alumni
export interface FacultyProfilePlaceholder {
  userId: string;
  department: string;
  designation: string;
}

export interface AlumniProfilePlaceholder {
  userId: string;
  graduationYear: number;
  currentEmployer: string | null;
}

// TODO(placements-team): flesh out — base path /api/placements
export interface PlacementDrivePlaceholder {
  id: string;
  companyName: string;
  role: string;
  eligibleBatchYears: number[];
  driveDate: string; // ISO date
}