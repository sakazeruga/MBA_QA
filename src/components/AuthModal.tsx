'use client';

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import type { UserRole } from '@/lib/types';

export function AuthModal() {
    const { showAuthModal, setShowAuthModal, login } = useAuth();
    const [name, setName] = useState('');
    const [role, setRole] = useState<UserRole>('seeker');

    if (!showAuthModal) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        login(name.trim(), role);
    };

    return (
        <div className="modal-overlay" onClick={() => setShowAuthModal(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>MBA Insight Catalyst へようこそ</h2>
                    <p className="modal-subtitle">あなたの役割を選択してください</p>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="role-selector">
                        <button
                            type="button"
                            className={`role-card ${role === 'seeker' ? 'role-card--active' : ''}`}
                            onClick={() => setRole('seeker')}
                        >
                            <span className="role-icon">🔍</span>
                            <span className="role-title">相談者 (Seeker)</span>
                            <span className="role-desc">MBAについて質問する</span>
                        </button>
                        <button
                            type="button"
                            className={`role-card ${role === 'expert' ? 'role-card--active' : ''}`}
                            onClick={() => setRole('expert')}
                        >
                            <span className="role-icon">🎓</span>
                            <span className="role-title">回答者 (Expert)</span>
                            <span className="role-desc">MBAホルダーとして回答する</span>
                        </button>
                    </div>

                    <div className="form-group">
                        <label htmlFor="auth-name">
                            {role === 'seeker' ? '表示名（匿名OK）' : 'お名前（ペンネーム可）'}
                        </label>
                        <input
                            id="auth-name"
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder={role === 'seeker' ? '匿名ユーザー' : 'T.Yamada'}
                            className="input"
                            required
                        />
                    </div>

                    {role === 'expert' && (
                        <div className="credential-notice">
                            <span className="credential-icon">✓</span>
                            <span>MVP版ではクレデンシャル認証をスキップします</span>
                        </div>
                    )}

                    <button type="submit" className="btn-primary btn-lg btn-full">
                        {role === 'seeker' ? '相談を始める' : 'エキスパートとして参加'}
                    </button>
                </form>

                <button className="modal-close" onClick={() => setShowAuthModal(false)}>
                    ✕
                </button>
            </div>
        </div>
    );
}
