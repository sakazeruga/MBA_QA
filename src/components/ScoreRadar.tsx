'use client';

import React from 'react';
import { AIScoreBreakdown } from '@/lib/types';

interface ScoreRadarProps {
    score: AIScoreBreakdown;
    size?: number;
}

const AXES = [
    { key: 'logical' as const, label: '論理性', angle: -90 },
    { key: 'actionability' as const, label: '具体性', angle: 0 },
    { key: 'engagement' as const, label: '共感性', angle: 90 },
    { key: 'insight' as const, label: '独創性', angle: 180 },
];

export function ScoreRadar({ score, size = 160 }: ScoreRadarProps) {
    const center = size / 2;
    const maxRadius = size / 2 - 24;

    function getPoint(angle: number, value: number) {
        const rad = (angle * Math.PI) / 180;
        const r = (value / 100) * maxRadius;
        return {
            x: center + r * Math.cos(rad),
            y: center + r * Math.sin(rad),
        };
    }

    const points = AXES.map(axis => getPoint(axis.angle, score[axis.key]));
    const polygonPoints = points.map(p => `${p.x},${p.y}`).join(' ');

    // Grid circles
    const gridLevels = [25, 50, 75, 100];

    return (
        <div className="score-radar-container">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                {/* Grid circles */}
                {gridLevels.map(level => (
                    <circle
                        key={level}
                        cx={center}
                        cy={center}
                        r={(level / 100) * maxRadius}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="1"
                    />
                ))}

                {/* Axis lines */}
                {AXES.map(axis => {
                    const end = getPoint(axis.angle, 100);
                    return (
                        <line
                            key={axis.key}
                            x1={center}
                            y1={center}
                            x2={end.x}
                            y2={end.y}
                            stroke="rgba(255,255,255,0.12)"
                            strokeWidth="1"
                        />
                    );
                })}

                {/* Score polygon */}
                <polygon
                    points={polygonPoints}
                    fill="rgba(255, 193, 7, 0.2)"
                    stroke="rgba(255, 193, 7, 0.8)"
                    strokeWidth="2"
                    className="score-polygon"
                />

                {/* Score dots */}
                {points.map((p, i) => (
                    <circle
                        key={AXES[i].key}
                        cx={p.x}
                        cy={p.y}
                        r="4"
                        fill="#FFC107"
                        stroke="#1a1a2e"
                        strokeWidth="1.5"
                    />
                ))}

                {/* Labels */}
                {AXES.map(axis => {
                    const labelPos = getPoint(axis.angle, 120);
                    return (
                        <text
                            key={axis.key}
                            x={labelPos.x}
                            y={labelPos.y}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill="rgba(255,255,255,0.7)"
                            fontSize="10"
                            fontWeight="500"
                        >
                            {axis.label}
                        </text>
                    );
                })}
            </svg>

            {/* Score values */}
            <div className="score-values">
                {AXES.map(axis => (
                    <div key={axis.key} className="score-value-item">
                        <span className="score-value-label">{axis.label}</span>
                        <span className="score-value-num">{score[axis.key]}</span>
                    </div>
                ))}
                <div className="score-value-item score-value-total">
                    <span className="score-value-label">総合</span>
                    <span className="score-value-num">{score.total}</span>
                </div>
            </div>
        </div>
    );
}
