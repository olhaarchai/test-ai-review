export type AvailabilityStatus = 'available' | 'busy' | 'open_to_offers';

export interface ProjectHistoryItem {
  projectId: string;
  projectTitle: string;
  startupName: string;
  role: string;
  joinedAt: string;
  leftAt: string | null;
  durationDays: number | null;
  current: boolean;
}

export interface Developer {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  bio: string;
  skills: string[];
  availability: AvailabilityStatus;
  projectHistory: ProjectHistoryItem[];
  githubUrl: string | null;
  linkedinUrl: string | null;
  createdAt: string;
}
