'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { AnswerCard } from '@/components/AnswerCard';
import { Question, Answer, CATEGORY_LABELS, CATEGORY_EMOJI } from '@/lib/types';

export default function QuestionDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { user, isAuthenticated, setShowAuthModal, refreshUser } = useAuth();
    const questionId = params.id as string;

    const [question, setQuestion] = useState<Question | null>(null);
    const [answers, setAnswers] = useState<Answer[]>([]);
    const [answerContent, setAnswerContent] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);

    const fetchData = useCallback(async () => {
        try {
            const [qRes, aRes] = await Promise.all([
                fetch(`/api/questions`),
                fetch(`/api/answers?questionId=${questionId}`),
            ]);
            const qData = await qRes.json();
            const aData = await aRes.json();

            const q = qData.questions.find((q: Question) => q.id === questionId);
            setQuestion(q ?? null);
            setAnswers(aData.answers);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }, [questionId]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleSubmitAnswer = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!answerContent.trim() || !user) return;
        setSubmitting(true);

        try {
            // 1. Create the answer
            const createRes = await fetch('/api/answers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    questionId,
                    expertId: user.id,
                    expertName: user.displayName,
                    expertRank: user.rankTitle,
                    content: answerContent.trim(),
                }),
            });
            const { answer } = await createRes.json();

            // Add it to the list immediately (with isScoring=true)
            setAnswers(prev => [answer, ...prev]);
            setAnswerContent('');

            // 2. Trigger AI scoring
            const scoreRes = await fetch('/api/ai-score', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    answerId: answer.id,
                    expertId: user.id,
                    questionContent: question?.content ?? '',
                    answerContent: answerContent.trim(),
                }),
            });
            const { score } = await scoreRes.json();

            // 3. Update the answer in-place with score
            setAnswers(prev =>
                prev.map(a =>
                    a.id === answer.id ? { ...a, aiScore: score, isScoring: false } : a
                )
            );

            // 4. Refresh user data to get updated total score
            refreshUser();
        } catch (err) {
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="question-detail">
                <div className="empty-state">
                    <span className="empty-state-icon">⏳</span>
                    <p>読み込み中...</p>
                </div>
            </div>
        );
    }

    if (!question) {
        return (
            <div className="question-detail">
                <div className="empty-state">
                    <span className="empty-state-icon">❌</span>
                    <p>質問が見つかりませんでした</p>
                    <Link href="/dashboard" className="btn-primary btn-md" style={{ marginTop: 16, display: 'inline-flex' }}>
                        質問一覧に戻る
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="question-detail">
            <Link href="/dashboard" className="back-link">
                ← 質問一覧に戻る
            </Link>

            <div className="question-detail-header">
                <div className="question-meta">
                    <span className="question-category">
                        {CATEGORY_EMOJI[question.category]} {CATEGORY_LABELS[question.category]}
                    </span>
                    <span>by {question.seekerName}</span>
                </div>
                <h1>{question.title}</h1>
            </div>

            <div className="question-full-content">
                {question.content}
            </div>

            {/* Answers Section */}
            <div className="answers-section">
                <h2>💬 回答 ({answers.length}件)</h2>

                {answers.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-state-icon">📝</span>
                        <p>まだ回答がありません。最初の回答者になりましょう！</p>
                    </div>
                ) : (
                    answers.map(a => <AnswerCard key={a.id} answer={a} />)
                )}
            </div>

            {/* Answer Form */}
            {isAuthenticated && user?.role === 'expert' ? (
                <form onSubmit={handleSubmitAnswer} className="answer-form">
                    <h3>🎓 エキスパートとして回答する</h3>
                    <div className="form-group">
                        <textarea
                            value={answerContent}
                            onChange={e => setAnswerContent(e.target.value)}
                            placeholder="あなたのMBA知見を活かした回答を入力してください...&#10;&#10;具体的な経験やフレームワークを用いると高スコアにつながります。"
                            className="textarea"
                            rows={8}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn-primary btn-lg btn-full"
                        disabled={submitting || !answerContent.trim()}
                    >
                        {submitting ? 'AIが採点中...' : '回答を投稿（AI自動採点）'}
                    </button>
                </form>
            ) : isAuthenticated && user?.role === 'seeker' ? (
                <div className="expert-only-notice">
                    🔒 回答はエキスパート（認証済みMBAホルダー）のみ可能です
                </div>
            ) : (
                <div className="expert-only-notice">
                    <p>回答するにはログインが必要です</p>
                    <button
                        onClick={() => setShowAuthModal(true)}
                        className="btn-primary btn-md"
                        style={{ marginTop: 12 }}
                    >
                        ログイン
                    </button>
                </div>
            )}
        </div>
    );
}
