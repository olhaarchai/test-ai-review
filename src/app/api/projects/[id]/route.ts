import { NextRequest, NextResponse } from 'next/server';
import { findProjectById } from '@/lib/mock/projects';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = findProjectById(id);

  if (!project) {
    return NextResponse.json({ message: 'Project not found' }, { status: 404 });
  }

  return NextResponse.json(project);
}
