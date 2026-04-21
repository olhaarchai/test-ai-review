import { User } from '@/types/auth';

export interface StoredUser extends User {
  passwordHash: string;
}

export const mockUsers: StoredUser[] = [
  {
    id: 'dev-1',
    name: 'Alex Chen',
    email: 'alex@example.com',
    role: 'developer',
    skills: ['TypeScript', 'React', 'Node.js', 'Python', 'PostgreSQL'],
    avatarUrl: null,
    bio: 'Full-stack engineer with 6 years of experience.',
    createdAt: '2023-06-10',
    passwordHash: 'hashed_password_1',
  },
  {
    id: 'dev-3',
    name: 'James Okafor',
    email: 'james@example.com',
    role: 'developer',
    skills: ['Go', 'Kafka', 'PostgreSQL', 'AWS'],
    avatarUrl: null,
    bio: 'Backend architect.',
    createdAt: '2024-01-05',
    passwordHash: 'hashed_password_2',
  },
  {
    id: 'startup-1',
    name: 'CodeSense Inc.',
    email: 'hello@codesense.io',
    role: 'startup',
    skills: [],
    avatarUrl: null,
    bio: 'Building AI-powered developer tools.',
    createdAt: '2023-12-01',
    passwordHash: 'hashed_password_3',
  },
];

let users = [...mockUsers];

export const findUserByEmail = (email: string) =>
  users.find((u) => u.email === email);

export const createUser = (data: StoredUser) => {
  users = [...users, data];
  return data;
};
