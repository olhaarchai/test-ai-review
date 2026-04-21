import { NextRequest, NextResponse } from 'next/server';
import { findDeveloperById } from '@/lib/mock/developers';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const developer = findDeveloperById(id);

  if (!developer) {
    return NextResponse.json({ message: 'Developer not found' }, { status: 404 });
  }

  return NextResponse.json(developer);
}
