'use client';

import React from 'react';
import Link from 'next/link';
import { Question, CATEGORY_LABELS, CATEGORY_EMOJI } from '@/lib/types';

interface QuestionCardProps {
    question: Question;
}

export function QuestionCard({ question }: QuestionCardProps) {
    const timeAgo = getTimeAgo(question.createdAt);

    return (
        <Link href={`/questions/${question.id}`} className="question-card">
            <div className="question-card-header">
                <span className="question-category">
                    {CATEGORY_EMOJI[question.category]} {CATEGORY_LABELS[question.category]}
                </span>
                <span className="question-time">{timeAgo}</span>
            </div>

            <h3 className="question-card-title">{question.title}</h3>

            <p className="question-card-content">
                {question.content.length > 120
                    ? question.content.slice(0, 120) + '...'
                    : question.content}
            </p>

            <div className="question-card-footer">
                <span className="question-answers">
                    💬 {question.answerCount}件の回答
                </span>
                <span className="question-author">by {question.seekerName}</span>
            </div>
        </Link>
    );
}

function getTimeAgo(dateStr: string): string {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'たった今';
    if (hours < 24) return `${hours}時間前`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days}日前`;
    const months = Math.floor(days / 30);
    return `${months}ヶ月前`;
}
