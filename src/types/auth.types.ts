import { UserRole } from "@/lib/constants/role.constants";

export interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface RegisterUserResponse {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: Date;
}
