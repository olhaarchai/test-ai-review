import { NextRequest, NextResponse } from 'next/server';
import { getApplicationById, updateApplicationStatus } from '@/lib/mock/applications';

function getUserFromToken(req: NextRequest): { id: string; email: string } | null {
  const auth = req.headers.get('authorization');
  if (!auth?.startsWith('Bearer ')) return null;
  try {
    return JSON.parse(Buffer.from(auth.slice(7), 'base64').toString()) as { id: string; email: string };
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = getUserFromToken(req);
  if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const app = getApplicationById(id);
  if (!app) return NextResponse.json({ message: 'Application not found' }, { status: 404 });

  if (app.developerId !== user.id) {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  return NextResponse.json(app);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = getUserFromToken(req);
  if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const app = getApplicationById(id);
  if (!app) return NextResponse.json({ message: 'Application not found' }, { status: 404 });

  if (app.developerId !== user.id) {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const updates = await req.json() as Partial<typeof app>;
  const updated = updateApplicationStatus(id, updates);
  return NextResponse.json(updated);
}
