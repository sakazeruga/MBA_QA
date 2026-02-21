// ============================================================
// API: AI Scoring Engine
// ============================================================

import { NextRequest, NextResponse } from 'next/server';
import { scoreAnswer } from '@/lib/ai-scorer';
import { updateAnswerScore, updateUserScore } from '@/lib/store';

export async function POST(request: NextRequest) {
    const { answerId, expertId, questionContent, answerContent } = await request.json();

    if (!answerId || !answerContent) {
        return NextResponse.json({ error: 'answerId and answerContent required' }, { status: 400 });
    }

    // Score the answer using AI (or mock)
    const score = await scoreAnswer(questionContent ?? '', answerContent);

    // Update the answer with the score
    const updatedAnswer = updateAnswerScore(answerId, score);

    // Update the expert's total score
    if (expertId) {
        updateUserScore(expertId, score.total);
    }

    return NextResponse.json({ score, answer: updatedAnswer });
}
