import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail } from '@/lib/mock/users';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json() as { email: string; password: string };

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    const user = findUserByEmail(email);
    if (!user) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    // In a real app: bcrypt.compare(password, user.passwordHash)
    const { passwordHash: _, ...safeUser } = user;
    const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email })).toString('base64');

    return NextResponse.json({ user: safeUser, token });
  } catch {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
