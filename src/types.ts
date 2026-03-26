export type UserRole = 'admin' | 'extension_officer' | 'clerk';

export interface User {
  userId?: number;
  id?: number;
  email: string;
  fullName: string;
  role: UserRole;
  contactPhone?: string;
  region?: string;
  profileImage?: string;
  totalFarmerVisits?: number;
  totalComplaintsResolved?: number;
  lastLoginAt?: string;
  isTemporaryPassword?: boolean;
}

export interface AuthResponse {
  accessToken: string;
  token?: string;
  refreshToken: string;
  requiresPasswordChange: boolean;
  user: User;
}
