import { NextResponse } from 'next/server';
import { mockProjects } from '@/lib/mock/projects';

export async function GET() {
  return NextResponse.json(mockProjects);
}
