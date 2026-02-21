// ============================================================
// MBA Insight Catalyst — In-Memory Data Store
// ============================================================
// MVP uses in-memory store. Replace with Supabase in production.

import {
    User, Question, Answer, AIScoreBreakdown,
    getRankForScore, type QuestionCategory
} from './types';

// ============================================================
// Seed Data
// ============================================================
const SEED_USERS: User[] = [
    {
        id: 'expert-1',
        name: '田中 太郎',
        displayName: 'T.Tanaka',
        role: 'expert',
        credentialStatus: 'verified',
        totalScore: 1250,
        answerCount: 15,
        rankTitle: 'Gold',
        bio: 'グロービスMBA 2022年卒。戦略コンサルティングファーム勤務。',
        school: 'グロービス経営大学院',
        graduationYear: 2022,
        createdAt: '2025-01-15T09:00:00Z',
    },
    {
        id: 'expert-2',
        name: '佐藤 花子',
        displayName: 'H.Sato',
        role: 'expert',
        credentialStatus: 'verified',
        totalScore: 580,
        answerCount: 8,
        rankTitle: 'Silver',
        bio: 'グロービスMBA 2023年卒。スタートアップ CFO。',
        school: 'グロービス経営大学院',
        graduationYear: 2023,
        createdAt: '2025-03-10T09:00:00Z',
    },
    {
        id: 'seeker-1',
        name: '匿名ユーザー',
        displayName: '匿名',
        role: 'seeker',
        credentialStatus: 'pending',
        totalScore: 0,
        answerCount: 0,
        rankTitle: 'Bronze',
        createdAt: '2025-06-01T09:00:00Z',
    },
];

const SEED_QUESTIONS: Question[] = [
    {
        id: 'q-1',
        title: 'MBA取得後のキャリアチェンジで最も重要なことは？',
        content: '現在メーカー勤務（30歳）です。MBAを取得した後、コンサルティング業界へのキャリチェンジを考えています。MBA取得者の皆さんが実際に感じた「キャリアチェンジで最も重要だったこと」を教えてください。転職活動のタイミング、ネットワーキングの方法、面接対策など具体的なアドバイスをお願いします。',
        category: 'career',
        seekerId: 'seeker-1',
        seekerName: '匿名',
        answerCount: 2,
        createdAt: '2025-12-01T10:00:00Z',
    },
    {
        id: 'q-2',
        title: 'グロービスMBAの費用対効果をどう評価しますか？',
        content: 'グロービスのMBAプログラムへの入学を検討しています。学費は約300万円と聞いていますが、卒業生の方は投資に見合うリターンを感じていますか？年収の変化、スキルの向上、人脈形成など、具体的な費用対効果について教えてください。',
        category: 'admissions',
        seekerId: 'seeker-1',
        seekerName: '匿名',
        answerCount: 1,
        createdAt: '2025-12-05T14:00:00Z',
    },
    {
        id: 'q-3',
        title: '新規事業の立ち上げにおけるMBAフレームワークの実践的活用法',
        content: '社内で新規事業の立ち上げを任されました。MBAで学んだフレームワーク（3C、SWOT、ビジネスモデルキャンバスなど）を実際の事業立ち上げにどのように活用すべきか、実践的なアドバイスをお聞きしたいです。教科書通りにはいかないと思いますが、MBAの知識が実際に役立った場面を教えてください。',
        category: 'strategy',
        seekerId: 'seeker-1',
        seekerName: '匿名',
        answerCount: 1,
        createdAt: '2025-12-10T11:00:00Z',
    },
];

const SEED_ANSWERS: Answer[] = [
    {
        id: 'a-1',
        questionId: 'q-1',
        expertId: 'expert-1',
        expertName: 'T.Tanaka',
        expertRank: 'Gold',
        content: '私自身、MBAを取得後に事業会社からコンサルティングファームへ転職しました。最も重要だったのは「在学中からの戦略的ネットワーキング」です。\n\n具体的には：\n1. **MBA同期のコンサル在籍者との関係構築** — クラスメイトの中にすでにコンサルで働いている方がいれば、積極的につながりましょう。リファラル採用は非常に有効です。\n2. **ケース面接の徹底準備** — MBAの授業で学ぶケーススタディとコンサルの面接は別物です。Victor Chengの「Case in Point」で100ケース以上練習しました。\n3. **転職タイミングは卒業1-2ヶ月前がベスト** — 在学中に内定を取り、卒業後すぐに入社できるよう逆算してください。\n\n「MBAの学位」自体は足切りに使われるだけです。差別化は「MBA中に何をしたか」で決まります。',
        aiScore: { logical: 88, actionability: 92, insight: 78, engagement: 85, total: 86 },
        isScoring: false,
        createdAt: '2025-12-02T15:00:00Z',
    },
    {
        id: 'a-2',
        questionId: 'q-1',
        expertId: 'expert-2',
        expertName: 'H.Sato',
        expertRank: 'Silver',
        content: 'キャリアチェンジで最も重要なのは「Why MBA × Why 新しい業界」のストーリーを一貫して語れることだと思います。\n\n30歳でのキャリアチェンジは遅くありません。むしろメーカーでの実務経験は大きな武器になります。私の場合、MBA中にスタートアップでのインターンシップを経験し、それがCFOポジションへの転職につながりました。\n\n一点注意すべきは、年収が一時的に下がる可能性があることです。長期的なキャリア価値で判断してください。',
        aiScore: { logical: 75, actionability: 68, insight: 82, engagement: 90, total: 79 },
        isScoring: false,
        createdAt: '2025-12-03T09:00:00Z',
    },
    {
        id: 'a-3',
        questionId: 'q-2',
        expertId: 'expert-1',
        expertName: 'T.Tanaka',
        expertRank: 'Gold',
        content: '費用対効果は人によって大きく異なりますが、私の場合は十分にリターンがありました。\n\n**数字で見るROI：**\n- 投資額：約300万円（2年間）\n- 年収変化：MBA前650万→MBA後1,100万（約70%アップ）\n- 回収期間：約8ヶ月で投資回収\n\n**数字以外の価値：**\n- 一生涯の人脈（同期150名）が最大の資産\n- 思考フレームワークの基盤があることで意思決定の質が向上\n- 「MBAホルダー」という社内でのポジショニング効果\n\nただし注意点として、「MBAを取れば自動的に年収が上がる」わけではありません。MBA中にどれだけストレッチするかが全てです。',
        aiScore: { logical: 90, actionability: 85, insight: 72, engagement: 88, total: 84 },
        isScoring: false,
        createdAt: '2025-12-06T11:00:00Z',
    },
    {
        id: 'a-4',
        questionId: 'q-3',
        expertId: 'expert-2',
        expertName: 'H.Sato',
        expertRank: 'Silver',
        content: '新規事業でMBAフレームワークが最も役立つのは「捨てる判断」をする時です。\n\n実践的なアドバイス：\n1. **ビジネスモデルキャンバスは「仮説マップ」として使う** — 完成形ではなく、検証すべき仮説の可視化ツールとして活用。最初の1ヶ月で3回は書き直す前提でOK。\n2. **3Cよりも「顧客開発モデル」を優先** — 教科書的な3C分析は後回し。まずは想定顧客50人にインタビューしてください。\n3. **財務モデルは「2枚」作る** — 楽観シナリオと悲観シナリオ。経営層への説明には悲観シナリオをベースに。\n\n教科書通りにいかないからこそ、フレームワークは「考える起点」として価値があります。完璧な分析を目指すより、高速で仮説検証を回すことが重要です。',
        aiScore: { logical: 82, actionability: 95, insight: 88, engagement: 80, total: 86 },
        isScoring: false,
        createdAt: '2025-12-11T14:00:00Z',
    },
];

// ============================================================
// Store (Global State — Server-side)
// ============================================================
const users = new Map<string, User>(SEED_USERS.map(u => [u.id, u]));
const questions = new Map<string, Question>(SEED_QUESTIONS.map(q => [q.id, q]));
const answers = new Map<string, Answer>(SEED_ANSWERS.map(a => [a.id, a]));

let userCounter = 10;
let questionCounter = 10;
let answerCounter = 10;

// ---- Users ----
export function getUser(id: string): User | undefined {
    return users.get(id);
}

export function createUser(data: Omit<User, 'id' | 'createdAt' | 'totalScore' | 'answerCount' | 'rankTitle'>): User {
    const id = `user-${++userCounter}`;
    const user: User = {
        ...data,
        id,
        totalScore: 0,
        answerCount: 0,
        rankTitle: 'Bronze',
        createdAt: new Date().toISOString(),
    };
    users.set(id, user);
    return user;
}

export function updateUserScore(userId: string, additionalScore: number): User | undefined {
    const user = users.get(userId);
    if (!user) return undefined;
    user.totalScore += additionalScore;
    user.answerCount += 1;
    user.rankTitle = getRankForScore(user.totalScore);
    users.set(userId, user);
    return user;
}

// ---- Questions ----
export function getAllQuestions(): Question[] {
    return Array.from(questions.values()).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

export function getQuestion(id: string): Question | undefined {
    return questions.get(id);
}

export function createQuestion(data: {
    title: string;
    content: string;
    category: QuestionCategory;
    seekerId: string;
    seekerName: string;
}): Question {
    const id = `q-${++questionCounter}`;
    const question: Question = {
        ...data,
        id,
        answerCount: 0,
        createdAt: new Date().toISOString(),
    };
    questions.set(id, question);
    return question;
}

// ---- Answers ----
export function getAnswersForQuestion(questionId: string): Answer[] {
    return Array.from(answers.values())
        .filter(a => a.questionId === questionId)
        .sort((a, b) => {
            const scoreA = a.aiScore?.total ?? 0;
            const scoreB = b.aiScore?.total ?? 0;
            return scoreB - scoreA;
        });
}

export function createAnswer(data: {
    questionId: string;
    expertId: string;
    expertName: string;
    expertRank: string;
    content: string;
}): Answer {
    const id = `a-${++answerCounter}`;
    const answer: Answer = {
        ...data,
        id,
        expertRank: data.expertRank as Answer['expertRank'],
        aiScore: null,
        isScoring: true,
        createdAt: new Date().toISOString(),
    };
    answers.set(id, answer);

    // increment question answer count
    const q = questions.get(data.questionId);
    if (q) {
        q.answerCount += 1;
        questions.set(q.id, q);
    }

    return answer;
}

export function updateAnswerScore(answerId: string, score: AIScoreBreakdown): Answer | undefined {
    const answer = answers.get(answerId);
    if (!answer) return undefined;
    answer.aiScore = score;
    answer.isScoring = false;
    answers.set(answerId, answer);
    return answer;
}

export function getAnswersByExpert(expertId: string): Answer[] {
    return Array.from(answers.values())
        .filter(a => a.expertId === expertId)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
