'use client';

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const { setShowAuthModal, isAuthenticated } = useAuth();
  const router = useRouter();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.push('/dashboard');
    } else {
      setShowAuthModal(true);
    }
  };

  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <span className="hero-tag">
          ◆ クローズドMBA Q&Aプラットフォーム
        </span>

        <h1 className="hero-title">
          MBAホルダーの<span className="accent">知見</span>を
          <br />
          <span className="accent">資産</span>に変える
        </h1>

        <p className="hero-subtitle">
          認証済みMBAホルダーのみが回答できるQ&Aプラットフォーム。
          AIが回答を4つの軸で即時採点し、あなたの専門知見を可視化・資産化します。
        </p>

        <div className="hero-actions">
          <button onClick={handleGetStarted} className="btn-primary btn-lg">
            始める →
          </button>
          <button onClick={() => router.push('/dashboard')} className="btn-outline btn-lg">
            質問を見る
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-num">4</span>
            <span className="stat-label">AI評価軸</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">5</span>
            <span className="stat-label">ランク称号</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">∞</span>
            <span className="stat-label">成長ポテンシャル</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <h2 className="features-title">コア機能</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🤖</span>
            <h3>AI回答評価エンジン</h3>
            <p>
              論理性・具体性・独創性・ホスピタリティの4軸で回答をリアルタイム採点。
              GPT-4o搭載の高精度スコアリング。
            </p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🏆</span>
            <h3>クレジット・ランクシステム</h3>
            <p>
              回答スコアに応じてBronze → Silver → Gold → Platinum → Black の称号を獲得。
              あなたの専門性を証明。
            </p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🔐</span>
            <h3>クローズド・ゲート認証</h3>
            <p>
              認証済みMBAホルダーのみが回答可能。LinkedIn連携・修了証による厳格な資格認証。
            </p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">📊</span>
            <h3>ポートフォリオ公開</h3>
            <p>
              回答実績を個人コンサルのポートフォリオとして公開・共有。
              外部への実績証明に活用可能。
            </p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎭</span>
            <h3>匿名性の担保</h3>
            <p>
              相談者は完全匿名。回答者は実名/ペンネームを切り替え可能。
              安心して本音の相談ができる環境。
            </p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">📤</span>
            <h3>データ・エクスポート</h3>
            <p>
              将来の売却（EXIT）を見据えた設計。
              ユーザー動向・回答データの組織最適化エクスポート機能。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
