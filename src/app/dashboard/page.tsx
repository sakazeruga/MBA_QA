'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { QuestionCard } from '@/components/QuestionCard';
import { Question, CATEGORY_LABELS, CATEGORY_EMOJI, QuestionCategory } from '@/lib/types';

const ALL_CATEGORIES: (QuestionCategory | 'all')[] = [
    'all', 'strategy', 'finance', 'marketing', 'leadership', 'career', 'admissions', 'general',
];

export default function DashboardPage() {
    const { isAuthenticated, setShowAuthModal } = useAuth();
    const [questions, setQuestions] = useState<Question[]>([]);
    const [filter, setFilter] = useState<QuestionCategory | 'all'>('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/questions')
            .then(res => res.json())
            .then(data => {
                setQuestions(data.questions);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const filtered = filter === 'all'
        ? questions
        : questions.filter(q => q.category === filter);

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>質問一覧</h1>
                <Link
                    href="/questions/new"
                    className="btn-primary btn-md"
                    onClick={(e) => {
                        if (!isAuthenticated) {
                            e.preventDefault();
                            setShowAuthModal(true);
                        }
                    }}
                >
                    + 新しい質問を投稿
                </Link>
            </div>

            <div className="filter-bar">
                {ALL_CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        className={`filter-btn ${filter === cat ? 'filter-btn--active' : ''}`}
                        onClick={() => setFilter(cat)}
                    >
                        {cat === 'all' ? '🔥 すべて' : `${CATEGORY_EMOJI[cat]} ${CATEGORY_LABELS[cat]}`}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="empty-state">
                    <span className="empty-state-icon">⏳</span>
                    <p>読み込み中...</p>
                </div>
            ) : filtered.length === 0 ? (
                <div className="empty-state">
                    <span className="empty-state-icon">📭</span>
                    <p>このカテゴリの質問はまだありません</p>
                </div>
            ) : (
                <div className="questions-list">
                    {filtered.map(q => (
                        <QuestionCard key={q.id} question={q} />
                    ))}
                </div>
            )}
        </div>
    );
}
