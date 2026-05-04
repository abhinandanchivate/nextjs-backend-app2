export const USER_ROLES = {
  SALES: "SALES",
  FEASIBILITY_TEAM: "FEASIBILITY_TEAM",
  BSO: "BSO",
  FSM: "FSM",
  GOVERNANCE: "GOVERNANCE",
  ADMIN: "ADMIN",
} as const;

export type UserRole = keyof typeof USER_ROLES;
