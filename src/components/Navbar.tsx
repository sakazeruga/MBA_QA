'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { RankBadge } from './RankBadge';

export function Navbar() {
    const { user, isAuthenticated, logout, setShowAuthModal } = useAuth();

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <Link href="/" className="navbar-logo">
                    <span className="logo-icon">◆</span>
                    <span className="logo-text">MBA Insight Catalyst</span>
                </Link>

                <div className="navbar-links">
                    <Link href="/dashboard" className="nav-link">
                        質問一覧
                    </Link>
                    {isAuthenticated && (
                        <Link href="/profile" className="nav-link">
                            プロフィール
                        </Link>
                    )}
                </div>

                <div className="navbar-actions">
                    {isAuthenticated && user ? (
                        <div className="navbar-user">
                            <RankBadge rank={user.rankTitle} size="sm" />
                            <span className="user-name">{user.displayName}</span>
                            <span className="user-role-tag">{user.role === 'expert' ? 'Expert' : 'Seeker'}</span>
                            <button onClick={logout} className="btn-ghost btn-sm">
                                ログアウト
                            </button>
                        </div>
                    ) : (
                        <button onClick={() => setShowAuthModal(true)} className="btn-primary btn-sm">
                            ログイン
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}
