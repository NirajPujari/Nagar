export type UserRole = "admin" | "employee";

export interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  initials: string;
  title: string;
}
