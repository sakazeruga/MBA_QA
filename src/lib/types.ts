// ============================================================
// MBA Insight Catalyst — Core Type Definitions
// ============================================================

export type UserRole = 'seeker' | 'expert';

export type RankTitle = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Black';

export type CredentialStatus = 'pending' | 'verified' | 'rejected';

export type QuestionCategory =
  | 'strategy'
  | 'finance'
  | 'marketing'
  | 'leadership'
  | 'career'
  | 'admissions'
  | 'general';

export interface AIScoreBreakdown {
  logical: number;       // 論理性 (0-100)
  actionability: number; // 具体性 (0-100)
  insight: number;       // 独創性 (0-100)
  engagement: number;    // ホスピタリティ (0-100)
  total: number;         // 総合 (0-100)
}

export interface User {
  id: string;
  name: string;
  displayName: string;
  role: UserRole;
  credentialStatus: CredentialStatus;
  totalScore: number;
  answerCount: number;
  rankTitle: RankTitle;
  avatarUrl?: string;
  bio?: string;
  school?: string;
  graduationYear?: number;
  createdAt: string;
}

export interface Question {
  id: string;
  title: string;
  content: string;
  category: QuestionCategory;
  seekerId: string;
  seekerName: string;
  answerCount: number;
  createdAt: string;
}

export interface Answer {
  id: string;
  questionId: string;
  expertId: string;
  expertName: string;
  expertRank: RankTitle;
  content: string;
  aiScore: AIScoreBreakdown | null;
  isScoring: boolean;
  createdAt: string;
}

// ============================================================
// Rank Thresholds
// ============================================================
export const RANK_THRESHOLDS: { title: RankTitle; minScore: number; color: string; bgGradient: string }[] = [
  { title: 'Black',    minScore: 5000, color: '#1a1a2e', bgGradient: 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)' },
  { title: 'Platinum', minScore: 2500, color: '#e5e4e2', bgGradient: 'linear-gradient(135deg, #e5e4e2, #c0c0c0, #a8a8a8)' },
  { title: 'Gold',     minScore: 1000, color: '#ffd700', bgGradient: 'linear-gradient(135deg, #ffd700, #ffb347, #ff8c00)' },
  { title: 'Silver',   minScore: 300,  color: '#c0c0c0', bgGradient: 'linear-gradient(135deg, #c0c0c0, #a8a8a8, #808080)' },
  { title: 'Bronze',   minScore: 0,    color: '#cd7f32', bgGradient: 'linear-gradient(135deg, #cd7f32, #b8860b, #8b6914)' },
];

export function getRankForScore(score: number): RankTitle {
  for (const rank of RANK_THRESHOLDS) {
    if (score >= rank.minScore) return rank.title;
  }
  return 'Bronze';
}

export function getRankConfig(title: RankTitle) {
  return RANK_THRESHOLDS.find(r => r.title === title) ?? RANK_THRESHOLDS[RANK_THRESHOLDS.length - 1];
}

export const CATEGORY_LABELS: Record<QuestionCategory, string> = {
  strategy: '戦略',
  finance: 'ファイナンス',
  marketing: 'マーケティング',
  leadership: 'リーダーシップ',
  career: 'キャリア',
  admissions: '受験・入学',
  general: 'その他',
};

export const CATEGORY_EMOJI: Record<QuestionCategory, string> = {
  strategy: '♟️',
  finance: '📊',
  marketing: '📢',
  leadership: '🏆',
  career: '🚀',
  admissions: '🎓',
  general: '💬',
};
