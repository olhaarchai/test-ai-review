import { Project } from '@/types/project';

export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'AI Code Review Platform',
    startupName: 'CodeSense Inc.',
    startupId: 'startup-1',
    description:
      'We are building an AI-powered code review assistant that integrates with GitHub, GitLab and Bitbucket. The system analyzes PRs in real time, detects security vulnerabilities, suggests refactors, and learns from accepted/rejected suggestions over time.',
    aiDescription:
      'This project requires strong frontend skills combined with an understanding of developer tooling and GitHub APIs.',
    techStack: ['Next.js', 'TypeScript', 'Python', 'LangChain', 'PostgreSQL', 'Redis'],
    requiredSkills: ['TypeScript', 'React', 'Next.js', 'Python', 'PostgreSQL'],
    positions: [
      {
        id: 'pos-1-1',
        role: 'Lead Frontend Engineer',
        skills: ['TypeScript', 'React', 'Next.js', 'Redux'],
        status: 'filled',
        description: 'Own the entire frontend including the review dashboard and VS Code extension UI.',
      },
      {
        id: 'pos-1-2',
        role: 'ML Engineer',
        skills: ['Python', 'PyTorch', 'LangChain', 'OpenAI'],
        status: 'open',
        description: 'Fine-tune LLMs for code understanding and build the suggestion pipeline.',
      },
    ],
    team: [
      {
        developerId: 'dev-1',
        developerName: 'Alex Chen',
        developerAvatar: null,
        positionId: 'pos-1-1',
        role: 'Lead Frontend Engineer',
        joinedAt: '2024-01-15',
      },
    ],
    teamHistory: [
      {
        developerId: 'dev-1',
        developerName: 'Alex Chen',
        positionId: 'pos-1-1',
        role: 'Lead Frontend Engineer',
        joinedAt: '2024-01-15',
        leftAt: null,
        durationDays: null,
        departureReason: null,
      },
    ],
    status: 'in_progress',
    createdAt: '2024-01-01',
    startedAt: '2024-01-20',
  },
  {
    id: 'proj-2',
    title: 'DevMatch AI — Talent Marketplace',
    startupName: 'TalentOS',
    startupId: 'startup-2',
    description:
      'An AI-driven platform that matches startups with developers based on semantic skill similarity, not just keyword matching. Our matching engine analyzes GitHub activity, open source contributions, and project context to rank candidates.',
    aiDescription:
      'Strong backend skills and familiarity with ML pipelines are key for this role.',
    techStack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Kafka', 'AWS'],
    requiredSkills: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Machine Learning'],
    positions: [
      {
        id: 'pos-2-1',
        role: 'Backend Engineer',
        skills: ['Python', 'FastAPI', 'PostgreSQL', 'Kafka'],
        status: 'open',
        description: 'Build the matching engine API and data ingestion pipelines.',
      },
      {
        id: 'pos-2-2',
        role: 'Frontend Engineer',
        skills: ['React', 'TypeScript', 'GraphQL'],
        status: 'open',
        description: 'Build the candidate and startup dashboards.',
      },
    ],
    team: [],
    teamHistory: [
      {
        developerId: 'dev-2',
        developerName: 'Maria Santos',
        positionId: 'pos-2-ml',
        role: 'ML Engineer',
        joinedAt: '2023-08-01',
        leftAt: '2024-02-28',
        durationDays: 211,
        departureReason: 'completed',
      },
    ],
    status: 'open',
    createdAt: '2024-03-01',
    startedAt: null,
  },
  {
    id: 'proj-3',
    title: 'Smart Hiring OS',
    startupName: 'HireFlow',
    startupId: 'startup-3',
    description:
      'An end-to-end hiring operating system powered by AI. From job description optimization to automated screening, scheduling, and offer generation — we automate the tedious parts so hiring managers focus on what matters.',
    aiDescription:
      'This project needs a strong full-stack engineer comfortable with complex state management.',
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'AWS', 'OpenAI'],
    requiredSkills: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'AWS'],
    positions: [
      {
        id: 'pos-3-1',
        role: 'Senior Frontend Engineer',
        skills: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'Cypress'],
        status: 'filled',
        description: 'Lead the frontend architecture and own the hiring manager dashboard.',
      },
      {
        id: 'pos-3-2',
        role: 'DevOps Engineer',
        skills: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD'],
        status: 'open',
        description: 'Set up and maintain the cloud infrastructure and deployment pipelines.',
      },
    ],
    team: [
      {
        developerId: 'dev-4',
        developerName: 'Priya Nair',
        developerAvatar: null,
        positionId: 'pos-3-1',
        role: 'Senior Frontend Engineer',
        joinedAt: '2024-03-01',
      },
    ],
    teamHistory: [
      {
        developerId: 'dev-4',
        developerName: 'Priya Nair',
        positionId: 'pos-3-1',
        role: 'Senior Frontend Engineer',
        joinedAt: '2024-03-01',
        leftAt: null,
        durationDays: null,
        departureReason: null,
      },
    ],
    status: 'in_progress',
    createdAt: '2024-02-01',
    startedAt: '2024-03-05',
  },
  {
    id: 'proj-4',
    title: 'LLM Observability Dashboard',
    startupName: 'ObsAI',
    startupId: 'startup-4',
    description:
      'We are building the Datadog for LLM applications — real-time monitoring, cost tracking, latency analysis, and quality scoring for teams deploying AI in production. Think prompt tracing, token usage analytics, and anomaly detection.',
    aiDescription:
      'Strong data visualization and backend skills are critical for this project.',
    techStack: ['React', 'D3.js', 'Python', 'ClickHouse', 'Kafka', 'Kubernetes'],
    requiredSkills: ['React', 'Python', 'ClickHouse', 'Kafka', 'Data Visualization'],
    positions: [
      {
        id: 'pos-4-1',
        role: 'Frontend / Dataviz Engineer',
        skills: ['React', 'TypeScript', 'D3.js', 'WebSockets'],
        status: 'open',
        description: 'Build real-time dashboards and complex charts for LLM metrics.',
      },
      {
        id: 'pos-4-2',
        role: 'Data Engineer',
        skills: ['Python', 'ClickHouse', 'Kafka', 'dbt'],
        status: 'open',
        description: 'Design and build the data ingestion and aggregation layer.',
      },
    ],
    team: [],
    teamHistory: [],
    status: 'open',
    createdAt: '2024-04-01',
    startedAt: null,
  },
  {
    id: 'proj-5',
    title: 'AI Document Intelligence API',
    startupName: 'DocMind',
    startupId: 'startup-5',
    description:
      'A document processing API that extracts structured data from PDFs, invoices, contracts, and forms using vision LLMs. Customers integrate our REST API to automate their back-office workflows.',
    aiDescription:
      'This project suits engineers who enjoy working close to the ML stack and building reliable APIs.',
    techStack: ['Python', 'FastAPI', 'AWS', 'GPT-4V', 'PostgreSQL', 'Redis'],
    requiredSkills: ['Python', 'FastAPI', 'AWS', 'PostgreSQL', 'Docker'],
    positions: [
      {
        id: 'pos-5-1',
        role: 'Backend Engineer',
        skills: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
        status: 'open',
        description: 'Build and scale the document processing API.',
      },
    ],
    team: [],
    teamHistory: [],
    status: 'open',
    createdAt: '2024-03-20',
    startedAt: null,
  },
];

export const findProjectById = (id: string): Project | undefined =>
  mockProjects.find((p) => p.id === id);
