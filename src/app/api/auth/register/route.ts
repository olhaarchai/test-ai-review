import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail, createUser } from '@/lib/mock/users';
import { RegisterData } from '@/types/auth';

export async function POST(req: NextRequest) {
  try {
    const data = await req.json() as RegisterData;

    if (!data.email || !data.password || !data.name) {
      return NextResponse.json({ message: 'Name, email, and password are required' }, { status: 400 });
    }

    if (findUserByEmail(data.email)) {
      return NextResponse.json({ message: 'Email already registered' }, { status: 409 });
    }

    const newUser = createUser({
      id: `user-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role,
      skills: data.skills ?? [],
      avatarUrl: null,
      bio: '',
      createdAt: new Date().toISOString(),
      passwordHash: `hashed_${data.password}`,
    });

    const { passwordHash: _, ...safeUser } = newUser;
    const token = Buffer.from(JSON.stringify({ id: newUser.id, email: newUser.email })).toString('base64');

    return NextResponse.json({ user: safeUser, token }, { status: 201 });
  } catch {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
