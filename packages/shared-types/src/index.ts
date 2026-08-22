export type Role = "ADMIN" | "FACULTY" | "STUDENT" | "RECRUITER" | "ALUMNI";
export type RoleName = Role; // alias used across auth modules

export interface AuthUserContext {
  userId: string;
  email: string;
  roles: Role[];
}

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: Role[];
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
}