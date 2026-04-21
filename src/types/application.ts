export type ApplicationStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'test_sent'
  | 'test_submitted'
  | 'hired';

export interface Application {
  id: string;
  projectId: string;
  projectTitle: string;
  positionId: string;
  positionRole: string;
  developerId: string;
  status: ApplicationStatus;
  appliedAt: string;
  testAssignedAt: string | null;
  testDeadline: string | null;
  testSubmittedAt: string | null;
  hiredAt: string | null;
}
