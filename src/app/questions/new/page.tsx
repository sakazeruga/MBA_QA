'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { CATEGORY_LABELS, CATEGORY_EMOJI, QuestionCategory } from '@/lib/types';

export default function NewQuestionPage() {
    const { user, isAuthenticated, setShowAuthModal } = useAuth();
    const router = useRouter();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState<QuestionCategory>('general');
    const [submitting, setSubmitting] = useState(false);

    if (!isAuthenticated) {
        return (
            <div className="new-question">
                <div className="empty-state">
                    <span className="empty-state-icon">🔒</span>
                    <p>質問を投稿するにはログインが必要です</p>
                    <button onClick={() => setShowAuthModal(true)} className="btn-primary btn-md" style={{ marginTop: 16 }}>
                        ログイン
                    </button>
                </div>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) return;
        setSubmitting(true);

        try {
            const res = await fetch('/api/questions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: title.trim(),
                    content: content.trim(),
                    category,
                    seekerId: user?.id,
                    seekerName: user?.displayName ?? '匿名',
                }),
            });
            const data = await res.json();
            router.push(`/questions/${data.question.id}`);
        } catch (err) {
            console.error(err);
            setSubmitting(false);
        }
    };

    return (
        <div className="new-question">
            <button onClick={() => router.back()} className="back-link">
                ← 戻る
            </button>

            <h1>新しい質問を投稿</h1>
            <p className="page-subtitle">MBAホルダーから専門的なアドバイスを受けましょう</p>

            <form onSubmit={handleSubmit} className="new-question-form">
                <div className="form-group">
                    <label htmlFor="q-category">カテゴリ</label>
                    <select
                        id="q-category"
                        value={category}
                        onChange={e => setCategory(e.target.value as QuestionCategory)}
                        className="select"
                    >
                        {(Object.keys(CATEGORY_LABELS) as QuestionCategory[]).map(cat => (
                            <option key={cat} value={cat}>
                                {CATEGORY_EMOJI[cat]} {CATEGORY_LABELS[cat]}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="q-title">タイトル</label>
                    <input
                        id="q-title"
                        type="text"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="例：MBA取得後のキャリアチェンジで最も重要なことは？"
                        className="input"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="q-content">詳細</label>
                    <textarea
                        id="q-content"
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        placeholder="具体的な状況や知りたいことを詳しく書いてください..."
                        className="textarea"
                        rows={6}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="btn-primary btn-lg btn-full"
                    disabled={submitting || !title.trim() || !content.trim()}
                >
                    {submitting ? '投稿中...' : '質問を投稿する'}
                </button>
            </form>
        </div>
    );
}
