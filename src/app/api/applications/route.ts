import { NextRequest, NextResponse } from 'next/server';
import { getApplicationsByDeveloper, createApplication } from '@/lib/mock/applications';
import { findProjectById } from '@/lib/mock/projects';

function getUserFromToken(req: NextRequest): { id: string; email: string } | null {
  const auth = req.headers.get('authorization');
  if (!auth?.startsWith('Bearer ')) return null;
  try {
    return JSON.parse(Buffer.from(auth.slice(7), 'base64').toString()) as { id: string; email: string };
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const user = getUserFromToken(req);
  if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const apps = getApplicationsByDeveloper(user.id);
  return NextResponse.json(apps);
}

export async function POST(req: NextRequest) {
  const user = getUserFromToken(req);
  if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const { projectId, positionId } = await req.json() as { projectId: string; positionId: string };

  const project = findProjectById(projectId);
  if (!project) return NextResponse.json({ message: 'Project not found' }, { status: 404 });

  const position = project.positions.find((p) => p.id === positionId);
  if (!position) return NextResponse.json({ message: 'Position not found' }, { status: 404 });
  if (position.status !== 'open') return NextResponse.json({ message: 'Position is not open' }, { status: 409 });

  const app = createApplication({
    projectId,
    projectTitle: project.title,
    positionId,
    positionRole: position.role,
    developerId: user.id,
    status: 'pending',
    appliedAt: new Date().toISOString(),
    testAssignedAt: null,
    testDeadline: null,
    testSubmittedAt: null,
    hiredAt: null,
  });

  return NextResponse.json(app, { status: 201 });
}
