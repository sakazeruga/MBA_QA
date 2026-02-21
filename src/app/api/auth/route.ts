// ============================================================
// API: Mock Authentication
// ============================================================

import { NextRequest, NextResponse } from 'next/server';
import { getUser, createUser } from '@/lib/store';

export async function POST(request: NextRequest) {
    const { name, role } = await request.json();

    const user = createUser({
        name,
        displayName: role === 'seeker' ? '匿名' : name,
        role,
        credentialStatus: role === 'expert' ? 'verified' : 'pending',
        avatarUrl: undefined,
        bio: undefined,
        school: role === 'expert' ? 'グロービス経営大学院' : undefined,
        graduationYear: role === 'expert' ? 2024 : undefined,
    });

    return NextResponse.json({ user });
}

export async function GET(request: NextRequest) {
    const userId = request.nextUrl.searchParams.get('userId');
    if (!userId) {
        return NextResponse.json({ error: 'userId required' }, { status: 400 });
    }
    const user = getUser(userId);
    if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    return NextResponse.json({ user });
}
