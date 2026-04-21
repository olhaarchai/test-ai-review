export type ProjectStatus = 'open' | 'in_progress' | 'completed';
export type PositionStatus = 'open' | 'filled' | 'testing';
export type DepartureReason = 'completed' | 'resigned' | 'terminated';

export interface Position {
  id: string;
  role: string;
  skills: string[];
  status: PositionStatus;
  description: string;
}

export interface TeamMember {
  developerId: string;
  developerName: string;
  developerAvatar: string | null;
  positionId: string;
  role: string;
  joinedAt: string;
}

export interface TeamHistoryEntry {
  developerId: string;
  developerName: string;
  positionId: string;
  role: string;
  joinedAt: string;
  leftAt: string | null;
  durationDays: number | null;
  departureReason: DepartureReason | null;
}

export interface Project {
  id: string;
  title: string;
  startupName: string;
  startupId: string;
  description: string;
  techStack: string[];
  requiredSkills: string[];
  positions: Position[];
  team: TeamMember[];
  teamHistory: TeamHistoryEntry[];
  status: ProjectStatus;
  aiDescription: string;
  createdAt: string;
  startedAt: string | null;
}

export interface ProjectFilters {
  skills: string[];
  keyword: string;
  availability: 'all' | 'open' | 'in_progress';
}
