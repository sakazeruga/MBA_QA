// ============================================================
// API: Answers CRUD
// ============================================================

import { NextRequest, NextResponse } from 'next/server';
import { getAnswersForQuestion, createAnswer, getQuestion } from '@/lib/store';

export async function GET(request: NextRequest) {
    const questionId = request.nextUrl.searchParams.get('questionId');
    if (!questionId) {
        return NextResponse.json({ error: 'questionId required' }, { status: 400 });
    }
    const answers = getAnswersForQuestion(questionId);
    return NextResponse.json({ answers });
}

export async function POST(request: NextRequest) {
    const body = await request.json();

    const question = getQuestion(body.questionId);
    if (!question) {
        return NextResponse.json({ error: 'Question not found' }, { status: 404 });
    }

    const answer = createAnswer({
        questionId: body.questionId,
        expertId: body.expertId,
        expertName: body.expertName,
        expertRank: body.expertRank ?? 'Bronze',
        content: body.content,
    });

    return NextResponse.json({ answer });
}
