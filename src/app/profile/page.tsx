'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { RankBadge } from '@/components/RankBadge';
import { ScoreRadar } from '@/components/ScoreRadar';
import { Answer, RANK_THRESHOLDS, getRankForScore } from '@/lib/types';

export default function ProfilePage() {
    const { user, isAuthenticated, setShowAuthModal } = useAuth();
    const router = useRouter();
    const [answers, setAnswers] = useState<Answer[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            setLoading(false);
            return;
        }

        // Fetch user's answers using a simple query
        fetch(`/api/answers?questionId=q-1`)
            .then(r => r.json())
            .then(() => {
                // For MVP, we just show seeded data for the demo experts
                // In production, this would be filtered by expertId
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [user]);

    if (!isAuthenticated || !user) {
        return (
            <div className="profile">
                <div className="empty-state">
                    <span className="empty-state-icon">🔒</span>
                    <p>プロフィールを表示するにはログインが必要です</p>
                    <button onClick={() => setShowAuthModal(true)} className="btn-primary btn-md" style={{ marginTop: 16 }}>
                        ログイン
                    </button>
                </div>
            </div>
        );
    }

    // Calculate next rank
    const currentRankIdx = RANK_THRESHOLDS.findIndex(r => r.title === user.rankTitle);
    const nextRank = currentRankIdx > 0 ? RANK_THRESHOLDS[currentRankIdx - 1] : null;
    const currentThreshold = RANK_THRESHOLDS[currentRankIdx];
    const progressPercent = nextRank
        ? Math.min(100, ((user.totalScore - currentThreshold.minScore) / (nextRank.minScore - currentThreshold.minScore)) * 100)
        : 100;

    return (
        <div className="profile">
            <button onClick={() => router.back()} className="back-link">
                ← 戻る
            </button>

            {/* Profile Card */}
            <div className="profile-card">
                <div className="profile-avatar-lg">
                    {user.displayName.charAt(0)}
                </div>
                <div className="profile-info">
                    <h1>{user.displayName}</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                        <RankBadge rank={user.rankTitle} size="md" />
                        <span className="user-role-tag">{user.role === 'expert' ? 'Expert' : 'Seeker'}</span>
                    </div>
                    {user.bio && <p className="profile-bio">{user.bio}</p>}
                    {user.school && (
                        <p className="profile-bio" style={{ marginTop: 2 }}>
                            🎓 {user.school} {user.graduationYear && `(${user.graduationYear}卒)`}
                        </p>
                    )}
                </div>
            </div>

            {/* Stats */}
            <div className="profile-stats">
                <div className="profile-stat">
                    <span className="profile-stat-num">{user.totalScore}</span>
                    <span className="profile-stat-label">Total Score</span>
                </div>
                <div className="profile-stat">
                    <span className="profile-stat-num">{user.answerCount}</span>
                    <span className="profile-stat-label">回答数</span>
                </div>
                <div className="profile-stat">
                    <span className="profile-stat-num">
                        {user.answerCount > 0 ? Math.round(user.totalScore / user.answerCount) : 0}
                    </span>
                    <span className="profile-stat-label">平均スコア</span>
                </div>
            </div>

            {/* Rank Progress */}
            {user.role === 'expert' && (
                <div className="rank-progress">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 14, fontWeight: 600 }}>ランク進捗</span>
                        {nextRank ? (
                            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                                次のランク: <strong>{nextRank.title}</strong> (あと {nextRank.minScore - user.totalScore} pt)
                            </span>
                        ) : (
                            <span style={{ fontSize: 13, color: 'var(--accent)' }}>最高ランク到達！🏆</span>
                        )}
                    </div>
                    <div className="rank-progress-bar">
                        <div className="rank-progress-fill" style={{ width: `${progressPercent}%` }} />
                    </div>
                    <div className="rank-milestones">
                        {RANK_THRESHOLDS.slice().reverse().map(r => (
                            <span key={r.title} style={{ color: user.totalScore >= r.minScore ? 'var(--accent)' : undefined }}>
                                {r.title} ({r.minScore})
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Expert-only sections */}
            {user.role === 'expert' && (
                <div className="profile-section">
                    <h2>📊 回答履歴</h2>
                    {user.answerCount === 0 ? (
                        <div className="empty-state">
                            <p>まだ回答がありません。質問一覧から回答を投稿してスコアを獲得しましょう！</p>
                            <button
                                onClick={() => router.push('/dashboard')}
                                className="btn-primary btn-md"
                                style={{ marginTop: 12 }}
                            >
                                質問を見る
                            </button>
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>回答数: {user.answerCount}件 / 累計スコア: {user.totalScore}</p>
                            <button
                                onClick={() => router.push('/dashboard')}
                                className="btn-outline"
                                style={{ marginTop: 12 }}
                            >
                                もっと回答する
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Seeker notice */}
            {user.role === 'seeker' && (
                <div className="expert-only-notice">
                    <p>🎓 エキスパートとして登録すると、回答を投稿してクレジットを獲得できます</p>
                </div>
            )}
        </div>
    );
}
