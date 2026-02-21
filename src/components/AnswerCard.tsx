'use client';

import React from 'react';
import { Answer } from '@/lib/types';
import { RankBadge } from './RankBadge';
import { ScoreRadar } from './ScoreRadar';

interface AnswerCardProps {
    answer: Answer;
}

export function AnswerCard({ answer }: AnswerCardProps) {
    return (
        <div className="answer-card">
            <div className="answer-header">
                <div className="answer-expert">
                    <div className="answer-avatar">
                        {answer.expertName.charAt(0)}
                    </div>
                    <div className="answer-expert-info">
                        <span className="answer-expert-name">{answer.expertName}</span>
                        <RankBadge rank={answer.expertRank} size="sm" />
                    </div>
                </div>
                {answer.aiScore && (
                    <div className="answer-total-score">
                        <span className="answer-score-label">AI Score</span>
                        <span className="answer-score-num">{answer.aiScore.total}</span>
                    </div>
                )}
            </div>

            <div className="answer-content-text">
                {answer.content.split('\n').map((line, i) => {
                    if (line.startsWith('**') && line.endsWith('**')) {
                        return <p key={i} className="answer-bold">{line.replace(/\*\*/g, '')}</p>;
                    }
                    if (line.match(/^\d+\./)) {
                        return <p key={i} className="answer-list-item">{line}</p>;
                    }
                    if (line.startsWith('- ')) {
                        return <p key={i} className="answer-list-item">{line}</p>;
                    }
                    return line ? <p key={i}>{line}</p> : <br key={i} />;
                })}
            </div>

            {answer.isScoring && (
                <div className="answer-scoring">
                    <div className="scoring-spinner" />
                    <span>AIが採点中...</span>
                </div>
            )}

            {answer.aiScore && (
                <div className="answer-score-section">
                    <ScoreRadar score={answer.aiScore} />
                </div>
            )}
        </div>
    );
}
