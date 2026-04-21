import { Application } from '@/types/application';

export const mockApplications: Application[] = [
  {
    id: 'app-1',
    projectId: 'proj-2',
    projectTitle: 'DevMatch AI — Talent Marketplace',
    positionId: 'pos-2-1',
    positionRole: 'Backend Engineer',
    developerId: 'dev-3',
    status: 'test_sent',
    appliedAt: '2024-04-05T10:00:00Z',
    testAssignedAt: '2024-04-06T09:00:00Z',
    testDeadline: '2024-04-09T23:59:00Z',
    testSubmittedAt: null,
    hiredAt: null,
  },
  {
    id: 'app-2',
    projectId: 'proj-4',
    projectTitle: 'LLM Observability Dashboard',
    positionId: 'pos-4-1',
    positionRole: 'Frontend / Dataviz Engineer',
    developerId: 'dev-1',
    status: 'pending',
    appliedAt: '2024-04-10T14:30:00Z',
    testAssignedAt: null,
    testDeadline: null,
    testSubmittedAt: null,
    hiredAt: null,
  },
];

let applications = [...mockApplications];

export const getApplications = () => applications;
export const getApplicationById = (id: string) => applications.find((a) => a.id === id);
export const getApplicationsByDeveloper = (devId: string) =>
  applications.filter((a) => a.developerId === devId);

export const createApplication = (data: Omit<Application, 'id'>): Application => {
  const app: Application = { id: `app-${Date.now()}`, ...data };
  applications = [...applications, app];
  return app;
};

export const updateApplicationStatus = (
  id: string,
  updates: Partial<Application>
): Application | null => {
  const idx = applications.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  applications[idx] = { ...applications[idx], ...updates };
  return applications[idx];
};
