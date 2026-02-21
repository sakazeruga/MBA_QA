// ============================================================
// API: Questions CRUD
// ============================================================

import { NextRequest, NextResponse } from 'next/server';
import { getAllQuestions, createQuestion } from '@/lib/store';

export async function GET() {
    const questions = getAllQuestions();
    return NextResponse.json({ questions });
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    const question = createQuestion({
        title: body.title,
        content: body.content,
        category: body.category ?? 'general',
        seekerId: body.seekerId ?? 'anonymous',
        seekerName: body.seekerName ?? '匿名',
    });
    return NextResponse.json({ question });
}
