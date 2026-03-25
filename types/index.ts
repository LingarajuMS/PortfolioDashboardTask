export type ProgramPhase = "Phase I" | "Phase II" | "Phase III" | "Approved";

export type ProgramStatus =
  | "Active"
  | "On Hold"
  | "Completed"
  | "At Risk"
  | "Planning";

export type StudyStatus =
  | "Enrolling"
  | "Active"
  | "Completed"
  | "On Hold"
  | "Planned";

export type RiskLevel = "Low" | "Medium" | "High" | "Critical";

export type UserRole = "viewer" | "editor";

export interface Program {
  id: string;
  name: string;
  therapeuticArea: string;
  phase: ProgramPhase;
  status: ProgramStatus;
  riskLevel: RiskLevel;
  startDate: string;
  endDate: string;
  lastUpdated: string;
  description?: string;
}

export interface Study {
  id: string;
  programId: string;
  name: string;
  enrollmentTarget: number;
  enrollmentActual: number;
  status: StudyStatus;
  startDate: string;
  estimatedCompletionDate: string;
}

export interface Milestone {
  id: string;
  programId: string;
  title: string;
  description?: string;
  dueDate: string;
  completed: boolean;
  completedDate?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface ProgramWithDetails extends Program {
  studies: Study[];
  milestones: Milestone[];
}

export interface ProgramFilters {
  searchQuery?: string;
  phase?: ProgramPhase;
  therapeuticArea?: string;
  status?: ProgramStatus;
}

export interface ApiResponse<T> {
  data: T;
  error?: string;
  timestamp: string;
}

